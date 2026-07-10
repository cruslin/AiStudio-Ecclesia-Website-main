'use client';

import { useState, useEffect } from 'react';
import {
  collection, onSnapshot, query, orderBy, addDoc, updateDoc,
  deleteDoc, doc, serverTimestamp, limit,
} from 'firebase/firestore';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, db, googleProvider } from '@/lib/firebase';
import { useAuth } from '@/components/AuthProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  List, Calendar, MessageSquare, Users, Globe, Megaphone,
  BookOpen, Inbox, Settings, LogOut, Plus, Trash2, Edit2,
  Check, X, Phone, Mail, MapPin, Star, ChevronRight, Database,
} from 'lucide-react';

// ─── Sidebar navigation ──────────────────────────────────────────────────────

const sidebarSections = [
  {
    label: 'Content',
    items: [
      { id: 'services',      icon: List,        label: 'Services',      collection: 'services' },
      { id: 'announcements', icon: Megaphone,    label: 'Announcements', collection: 'announcements' },
      { id: 'events',        icon: Calendar,    label: 'Events',        collection: 'events' },
      { id: 'messages',      icon: MessageSquare,label: 'Messages',     collection: 'messages' },
      { id: 'sermons',       icon: BookOpen,    label: 'Sermons',       collection: 'sermons' },
      { id: 'hubs',          icon: Globe,       label: 'CITH Hubs',     collection: 'hubs' },
    ],
  },
  {
    label: 'Moderation',
    items: [
      { id: 'hub_applications', icon: Globe,    label: 'Hub Applications', collection: 'hub_applications' },
      { id: 'prayer_requests',  icon: Star,     label: 'Prayer Requests',  collection: 'prayer_requests' },
      { id: 'testimonies',      icon: Users,    label: 'Testimonies',      collection: 'testimonies' },
    ],
  },
  {
    label: 'Inbox',
    items: [
      { id: 'contacts',      icon: Mail,        label: 'Contacts',     collection: 'contacts' },
      { id: 'first_timers',  icon: Inbox,       label: 'First Timers', collection: 'first_timers' },
    ],
  },
  {
    label: 'Settings',
    items: [
      { id: 'site_config',   icon: Settings,    label: 'Site Config',  collection: 'site_config' },
    ],
  },
];

const contentTabs = new Set(['services', 'announcements', 'events', 'messages', 'sermons', 'hubs']);
const moderationTabs = new Set(['hub_applications', 'prayer_requests', 'testimonies']);
const inboxTabs = new Set(['contacts', 'first_timers']);

// ─── Field definitions for content forms ─────────────────────────────────────

function getFormFields(tab: string) {
  switch (tab) {
    case 'services':
      return [
        { key: 'title',       label: 'Service Title',          type: 'text',     required: true },
        { key: 'time',        label: 'Time (e.g. Sundays | 9AM)', type: 'text',  required: true },
        { key: 'description', label: 'Description',            type: 'textarea', required: true },
        { key: 'icon',        label: 'Lucide Icon Name',        type: 'text',     required: true },
        { key: 'order',       label: 'Display Order',          type: 'number',   required: true },
      ];
    case 'announcements':
      return [
        { key: 'title', label: 'Title',        type: 'text',     required: true },
        { key: 'date',  label: 'Date Label',   type: 'text',     required: true },
        { key: 'body',  label: 'Body',         type: 'textarea', required: true },
      ];
    case 'events':
      return [
        { key: 'title',       label: 'Event Title',   type: 'text',     required: true },
        { key: 'date',        label: 'Date',          type: 'text',     required: true },
        { key: 'time',        label: 'Time',          type: 'text',     required: true },
        { key: 'location',    label: 'Location',      type: 'text',     required: true },
        { key: 'category',    label: 'Category',      type: 'text',     required: true },
        { key: 'image',       label: 'Image URL',     type: 'text',     required: false },
        { key: 'description', label: 'Description',   type: 'textarea', required: false },
      ];
    case 'messages':
      return [
        { key: 'title',       label: 'Message Title', type: 'text',     required: true },
        { key: 'speaker',     label: 'Speaker',       type: 'text',     required: true },
        { key: 'date',        label: 'Date',          type: 'text',     required: true },
        { key: 'duration',    label: 'Duration',      type: 'text',     required: false },
        { key: 'thumbnail',   label: 'Thumbnail URL', type: 'text',     required: false },
        { key: 'videoUrl',    label: 'Video URL',     type: 'text',     required: false },
        { key: 'description', label: 'Description',   type: 'textarea', required: false },
        { key: 'isLatest',    label: 'Featured (Latest Message)', type: 'checkbox', required: false },
      ];
    case 'sermons':
      return [
        { key: 'title',    label: 'Sermon Title', type: 'text',     required: true },
        { key: 'preacher', label: 'Preacher',     type: 'text',     required: true },
        { key: 'date',     label: 'Date',         type: 'text',     required: true },
        { key: 'audioUrl', label: 'Audio URL',    type: 'text',     required: false },
        { key: 'category', label: 'Category',     type: 'text',     required: false },
      ];
    case 'hubs':
      return [
        { key: 'name',    label: 'Hub Name',    type: 'text',   required: true },
        { key: 'area',    label: 'Area / City', type: 'text',   required: true },
        { key: 'leader',  label: 'Leader',      type: 'text',   required: true },
        { key: 'phone',   label: 'Phone',       type: 'text',   required: false },
        { key: 'day',     label: 'Meeting Day & Time', type: 'text', required: true },
        { key: 'members', label: 'Members',     type: 'number', required: false },
      ];
    default:
      return [];
  }
}

// ─── Item preview line for the list column ────────────────────────────────────

function ItemPreview({ tab, item }: { tab: string; item: any }) {
  switch (tab) {
    case 'services':
      return <><p className="font-semibold text-sm">{item.title}</p><p className="text-xs text-gray-400">{item.time}</p></>;
    case 'announcements':
      return <><p className="font-semibold text-sm">{item.title}</p><p className="text-xs text-gray-400">{item.date}</p></>;
    case 'events':
      return <><p className="font-semibold text-sm">{item.title}</p><p className="text-xs text-gray-400">{item.date} · {item.location}</p></>;
    case 'messages':
      return (
        <div className="flex items-center gap-3">
          {item.thumbnail && <img src={item.thumbnail} className="w-14 h-10 object-cover rounded shrink-0" alt="" referrerPolicy="no-referrer" />}
          <div>
            <p className="font-semibold text-sm">{item.title}</p>
            <p className="text-xs text-gray-400">{item.speaker} · {item.date}</p>
            {item.isLatest && <Badge className="text-[10px] mt-1" style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold-dark)', border: 'none' }}>Featured</Badge>}
          </div>
        </div>
      );
    case 'sermons':
      return <><p className="font-semibold text-sm">{item.title}</p><p className="text-xs text-gray-400">{item.preacher} · {item.date}</p></>;
    case 'hubs':
      return (
        <>
          <p className="font-semibold text-sm">{item.name}</p>
          <p className="text-xs text-gray-400 flex items-center gap-1"><MapPin className="w-3 h-3" />{item.area} · {item.day}</p>
        </>
      );
    default:
      return <p className="font-semibold text-sm">{item.title || item.name || item.id}</p>;
  }
}

// ─── Moderation / Inbox card ──────────────────────────────────────────────────

function ModerationCard({ tab, item, onUpdate, onDelete }: {
  tab: string; item: any;
  onUpdate: (id: string, data: any) => void;
  onDelete: (id: string) => void;
}) {
  if (tab === 'hub_applications') return (
    <Card key={item.id} className="border border-gray-100 shadow-none rounded-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p className="font-bold text-sm">{item.hubName}</p>
            <p className="text-xs text-gray-500">{item.leader} · {item.area}</p>
            <p className="text-xs text-gray-400 flex items-center gap-1 mt-1"><Phone className="w-3 h-3" />{item.phone} <Mail className="w-3 h-3 ml-2" />{item.email}</p>
            <p className="text-xs text-gray-400 mt-1">Proposed time: {item.time}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge style={
              item.status === 'approved' ? { background: 'rgba(39,174,96,0.12)', color: '#27AE60', border: 'none' } :
              item.status === 'rejected' ? { background: 'rgba(235,87,87,0.12)', color: '#EB5757', border: 'none' } :
              { background: 'rgba(201,168,76,0.12)', color: 'var(--gold-dark)', border: 'none' }
            }>{item.status}</Badge>
            {item.status === 'pending' && <>
              <Button size="sm" className="h-7 px-3 text-xs" style={{ background: 'var(--gold)', color: 'var(--deep)' }} onClick={() => onUpdate(item.id, { status: 'approved' })}>
                <Check className="w-3 h-3 mr-1" /> Approve
              </Button>
              <Button size="sm" variant="outline" className="h-7 px-3 text-xs text-red-500 border-red-200 hover:bg-red-50" onClick={() => onUpdate(item.id, { status: 'rejected' })}>
                <X className="w-3 h-3 mr-1" /> Reject
              </Button>
            </>}
            <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-red-400 hover:text-red-600 hover:bg-red-50" onClick={() => onDelete(item.id)}>
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (tab === 'prayer_requests') return (
    <Card key={item.id} className="border border-gray-100 shadow-none rounded-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="font-bold text-sm">{item.name}</p>
              {item.public && <Badge className="text-[10px]" style={{ background: 'rgba(201,168,76,0.12)', color: 'var(--gold-dark)', border: 'none' }}>Public</Badge>}
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{item.request}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge style={item.answered ? { background: 'rgba(39,174,96,0.12)', color: '#27AE60', border: 'none' } : { background: 'rgba(201,168,76,0.12)', color: 'var(--gold-dark)', border: 'none' }}>
              {item.answered ? '✓ Answered' : '🙏 Praying'}
            </Badge>
            {!item.answered && (
              <Button size="sm" className="h-7 px-3 text-xs" style={{ background: 'var(--gold)', color: 'var(--deep)' }} onClick={() => onUpdate(item.id, { answered: true })}>
                Mark Answered
              </Button>
            )}
            <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-red-400 hover:text-red-600 hover:bg-red-50" onClick={() => onDelete(item.id)}>
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (tab === 'testimonies') return (
    <Card key={item.id} className="border border-gray-100 shadow-none rounded-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1">
            <p className="font-bold text-sm">{item.name}</p>
            <p className="text-xs font-semibold text-gray-500 mb-2" style={{ fontFamily: 'Cinzel, serif' }}>{item.title}</p>
            <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{item.body}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge style={item.approved ? { background: 'rgba(39,174,96,0.12)', color: '#27AE60', border: 'none' } : { background: 'rgba(201,168,76,0.12)', color: 'var(--gold-dark)', border: 'none' }}>
              {item.approved ? 'Approved' : 'Pending'}
            </Badge>
            {!item.approved && (
              <Button size="sm" className="h-7 px-3 text-xs" style={{ background: 'var(--gold)', color: 'var(--deep)' }} onClick={() => onUpdate(item.id, { approved: true })}>
                <Check className="w-3 h-3 mr-1" /> Approve
              </Button>
            )}
            <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-red-400 hover:text-red-600 hover:bg-red-50" onClick={() => onDelete(item.id)}>
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (tab === 'contacts') return (
    <Card key={item.id} className="border border-gray-100 shadow-none rounded-sm">
      <CardContent className="p-5">
        <p className="font-bold text-sm">{item.firstName} {item.lastName}</p>
        <p className="text-xs text-gray-500 mb-2">{item.email} · {item.subject}</p>
        <p className="text-sm text-gray-600 leading-relaxed">{item.message}</p>
      </CardContent>
    </Card>
  );

  if (tab === 'first_timers') return (
    <Card key={item.id} className="border border-gray-100 shadow-none rounded-sm">
      <CardContent className="p-5 flex items-center justify-between">
        <div>
          <p className="font-bold text-sm">{item.name}</p>
          <p className="text-xs text-gray-400">{item.email}{item.phone ? ` · ${item.phone}` : ''}</p>
          {item.source && <p className="text-xs text-gray-400 mt-0.5">Via: {item.source}</p>}
        </div>
        <Badge style={{ background: 'rgba(201,168,76,0.12)', color: 'var(--gold-dark)', border: 'none' }}>New Visitor</Badge>
      </CardContent>
    </Card>
  );

  return null;
}

// ─── Site Config panel ────────────────────────────────────────────────────────

const configFields = [
  { key: 'heroBadge',       label: 'Hero Badge Text' },
  { key: 'heroTitle',       label: 'Hero Title' },
  { key: 'heroSubtitle',    label: 'Hero Subtitle' },
  { key: 'livestreamUrl',   label: 'Livestream URL' },
  { key: 'livestreamTitle', label: 'Livestream Label' },
  { key: 'footerAddress',   label: 'Footer Address' },
  { key: 'footerEmail',     label: 'Footer Email' },
  { key: 'footerPhone',     label: 'Footer Phone' },
  { key: 'youtubeUrl',      label: 'YouTube URL' },
  { key: 'instagramUrl',    label: 'Instagram URL' },
  { key: 'facebookUrl',     label: 'Facebook URL' },
];

function SiteConfigPanel() {
  const [config, setConfig] = useState<any>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'site_config', 'main'), (d) => {
      if (d.exists()) setConfig(d.data());
    });
    return () => unsub();
  }, []);

  const handleSave = async () => {
    await updateDoc(doc(db, 'site_config', 'main'), config);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Card className="border border-gray-100 shadow-none rounded-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base" style={{ fontFamily: 'Cinzel, serif' }}>
          <Settings className="w-5 h-5" style={{ color: 'var(--gold)' }} /> Site Configuration
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {configFields.map(f => (
            <div key={f.key} className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400">{f.label}</label>
              <Input
                value={config[f.key] || ''}
                onChange={e => setConfig((p: any) => ({ ...p, [f.key]: e.target.value }))}
                className="rounded-sm text-sm"
                placeholder={f.label}
              />
            </div>
          ))}
        </div>
        <Button
          onClick={handleSave}
          className="rounded-sm font-bold tracking-widest uppercase text-sm mt-4"
          style={{ background: 'var(--gold)', color: 'var(--deep)' }}
        >
          {saved ? '✓ Saved!' : 'Save Configuration'}
        </Button>
      </CardContent>
    </Card>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const { user, role, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('services');
  const [data, setData] = useState<Record<string, any[]>>({});
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'done'>('idle');
  const [seedStatus, setSeedStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!user || role !== 'admin') return;
    const unsubs: (() => void)[] = [];

    const watchCollection = (col: string, qry: any) => {
      const unsub = onSnapshot(qry, (snap: any) => {
        setData(prev => ({ ...prev, [col]: snap.docs.map((d: any) => ({ id: d.id, ...d.data() })) }));
      });
      unsubs.push(unsub);
    };

    watchCollection('services',          query(collection(db, 'services'),          orderBy('order', 'asc')));
    watchCollection('announcements',     query(collection(db, 'announcements'),     orderBy('createdAt', 'desc')));
    watchCollection('events',            query(collection(db, 'events'),            orderBy('date', 'desc')));
    watchCollection('messages',          query(collection(db, 'messages'),          orderBy('date', 'desc')));
    watchCollection('sermons',           query(collection(db, 'sermons'),           orderBy('date', 'desc')));
    watchCollection('hubs',              query(collection(db, 'hubs'),              orderBy('area', 'asc')));
    watchCollection('hub_applications',  query(collection(db, 'hub_applications'),  orderBy('createdAt', 'desc')));
    watchCollection('prayer_requests',   query(collection(db, 'prayer_requests'),   orderBy('createdAt', 'desc')));
    watchCollection('testimonies',       query(collection(db, 'testimonies'),       orderBy('createdAt', 'desc')));
    watchCollection('contacts',          query(collection(db, 'contacts'),          orderBy('createdAt', 'desc'), limit(50)));
    watchCollection('first_timers',      query(collection(db, 'first_timers'),      orderBy('createdAt', 'desc'), limit(50)));

    return () => unsubs.forEach(u => u());
  }, [user, role]);

  const handleLogin = async () => {
    try { await signInWithPopup(auth, googleProvider); } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('loading');
    try {
      const payload = { ...formData };
      if (payload.order) payload.order = Number(payload.order);
      if (payload.members) payload.members = Number(payload.members);

      if (isEditing) {
        await updateDoc(doc(db, activeTab, isEditing), payload);
        setIsEditing(null);
      } else {
        if (['announcements', 'events', 'sermons'].includes(activeTab)) {
          payload.createdAt = serverTimestamp();
        }
        await addDoc(collection(db, activeTab), payload);
      }
      setFormData({});
      setSubmitStatus('done');
      setTimeout(() => setSubmitStatus('idle'), 1500);
    } catch {
      setSubmitStatus('idle');
    }
  };

  const handleDelete = async (colName: string, id: string) => {
    if (!confirm('Delete this item permanently?')) return;
    await deleteDoc(doc(db, colName, id));
  };

  const handleUpdate = async (colName: string, id: string, updates: any) => {
    await updateDoc(doc(db, colName, id), updates);
  };

  const startEdit = (item: any) => {
    setIsEditing(item.id);
    const { id, ...rest } = item;
    setFormData(rest);
  };

  const cancelEdit = () => { setIsEditing(null); setFormData({}); };

  const handleSeed = async () => {
    if (!confirm('This will write initial data (services, announcements, hubs, featured message, site config) into Firestore. Existing documents will NOT be overwritten. Continue?')) return;
    setSeedStatus('loading');
    try {
      const idToken = await user!.getIdToken();
      const res = await fetch('/api/admin/seed', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`,
        },
        body: JSON.stringify({}),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setSeedStatus('done');
      setTimeout(() => setSeedStatus('idle'), 4000);
    } catch (err: any) {
      console.error('Seed failed:', err);
      setSeedStatus('error');
      setTimeout(() => setSeedStatus('idle'), 4000);
    }
  };

  const currentData = data[activeTab] || [];
  const fields = getFormFields(activeTab);

  // ── Count badges ──
  const pendingApplications = (data['hub_applications'] || []).filter(x => x.status === 'pending').length;
  const unapprovedTestimonies = (data['testimonies'] || []).filter(x => !x.approved).length;

  if (loading) return (
    <div className="pt-40 flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <div className="w-10 h-10 rounded-full mx-auto mb-4 animate-pulse" style={{ background: 'var(--gold)' }} />
        <p className="text-gray-400 text-sm">Loading dashboard...</p>
      </div>
    </div>
  );

  if (!user || role !== 'admin') return (
    <div className="pt-40 pb-24 px-6 flex flex-col items-center justify-center min-h-[70vh]" style={{ background: 'var(--deep)' }}>
      <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ background: 'var(--gold)' }}>
        <span className="font-bold text-2xl" style={{ color: 'var(--deep)', fontFamily: 'Cinzel, serif' }}>E</span>
      </div>
      <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Admin Portal</p>
      <h1 className="text-4xl font-black mb-4 text-white tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>Restricted Access</h1>
      <div className="w-12 h-px mb-6" style={{ background: 'linear-gradient(90deg,transparent,var(--gold),transparent)' }} />
      <p className="text-white/60 mb-10 max-w-sm text-center" style={{ fontFamily: 'Crimson Pro, serif' }}>
        This area is reserved for church administrators. Sign in with an authorized Google account to manage content.
      </p>
      <Button onClick={handleLogin} size="lg" className="rounded-sm px-10 font-bold tracking-widest uppercase text-sm" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>
        Sign In with Google
      </Button>
    </div>
  );

  return (
    <div className="pt-20 min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300 bg-white border-r border-gray-100 shrink-0 flex flex-col min-h-screen sticky top-20 self-start overflow-y-auto`} style={{ maxHeight: 'calc(100vh - 5rem)' }}>
        <div className="p-4 flex items-center justify-between border-b border-gray-100">
          {sidebarOpen && (
            <span className="text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>Dashboard</span>
          )}
          <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(p => !p)} className="w-8 h-8 shrink-0 ml-auto">
            <ChevronRight className={`w-4 h-4 transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
          </Button>
        </div>

        <nav className="flex-1 p-2 space-y-4">
          {sidebarSections.map(section => (
            <div key={section.label}>
              {sidebarOpen && (
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-300 px-3 mb-1">{section.label}</p>
              )}
              {section.items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const badge = item.id === 'hub_applications' ? pendingApplications : item.id === 'testimonies' ? unapprovedTestimonies : 0;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id); setIsEditing(null); setFormData({}); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-medium transition-all ${isActive ? 'text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
                    style={isActive ? { background: 'var(--deep)' } : {}}
                  >
                    <Icon className="w-4 h-4 shrink-0" style={isActive ? { color: 'var(--gold)' } : {}} />
                    {sidebarOpen && (
                      <span className="flex-1 text-left truncate">{item.label}</span>
                    )}
                    {sidebarOpen && badge > 0 && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: 'var(--gold)', color: 'var(--deep)' }}>{badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User info + logout */}
        <div className="p-3 border-t border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-100 shrink-0 overflow-hidden">
            {user.photoURL && <img src={user.photoURL} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
          </div>
          {sidebarOpen && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate">{user.displayName}</p>
                <p className="text-[10px] text-gray-400 truncate">{role}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => signOut(auth)} className="w-7 h-7 shrink-0 text-gray-400 hover:text-red-500">
                <LogOut className="w-3.5 h-3.5" />
              </Button>
            </>
          )}
        </div>
      </aside>

      {/* Main area */}
      <main className="flex-1 p-8 min-w-0">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>
              {sidebarSections.flatMap(s => s.items).find(i => i.id === activeTab)?.label}
            </p>
            <h1 className="text-3xl font-black tracking-tight" style={{ fontFamily: 'Cinzel, serif' }}>
              {contentTabs.has(activeTab) ? 'Manage Content' :
               moderationTabs.has(activeTab) ? 'Moderate' :
               inboxTabs.has(activeTab) ? 'Inbox' : 'Settings'}
            </h1>
          </div>

          {/* Seed Database */}
          <div className="flex flex-col items-end gap-1">
            <Button
              onClick={handleSeed}
              disabled={seedStatus === 'loading'}
              variant="outline"
              className="rounded-sm text-xs font-bold tracking-widest uppercase border-dashed gap-2"
              style={
                seedStatus === 'done'  ? { borderColor: '#27AE60', color: '#27AE60' } :
                seedStatus === 'error' ? { borderColor: '#EB5757', color: '#EB5757' } :
                { borderColor: 'var(--gold)', color: 'var(--gold-dark)' }
              }
            >
              <Database className="w-3.5 h-3.5" />
              {seedStatus === 'loading' ? 'Seeding…' :
               seedStatus === 'done'    ? '✓ Seed Complete' :
               seedStatus === 'error'   ? '✗ Seed Failed' :
               'Seed Database'}
            </Button>
            {seedStatus === 'idle' && (
              <p className="text-[10px] text-gray-400">Writes starter content if collections are empty</p>
            )}
          </div>
        </div>

        {/* Site Config */}
        {activeTab === 'site_config' && <SiteConfigPanel />}

        {/* Moderation / Inbox tabs */}
        {(moderationTabs.has(activeTab) || inboxTabs.has(activeTab)) && (
          <div className="space-y-4">
            {currentData.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-sm border border-dashed border-gray-200">
                <p className="text-gray-400 text-sm">Nothing here yet.</p>
              </div>
            ) : currentData.map(item => (
              <ModerationCard
                key={item.id}
                tab={activeTab}
                item={item}
                onUpdate={(id, updates) => handleUpdate(activeTab, id, updates)}
                onDelete={(id) => handleDelete(activeTab, id)}
              />
            ))}
          </div>
        )}

        {/* Content tabs: form + list */}
        {contentTabs.has(activeTab) && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <Card className="lg:col-span-1 h-fit border border-gray-100 shadow-none rounded-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-base" style={{ fontFamily: 'Cinzel, serif' }}>
                  {isEditing ? <Edit2 className="w-4 h-4" style={{ color: 'var(--gold)' }} /> : <Plus className="w-4 h-4" style={{ color: 'var(--gold)' }} />}
                  {isEditing ? 'Edit Item' : 'Add New Item'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {fields.map(f => (
                    <div key={f.key} className="space-y-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-gray-400">{f.label}</label>
                      {f.type === 'textarea' ? (
                        <Textarea
                          value={formData[f.key] || ''}
                          onChange={e => setFormData((p: any) => ({ ...p, [f.key]: e.target.value }))}
                          required={f.required}
                          className="rounded-sm min-h-[80px] text-sm"
                          placeholder={f.label}
                        />
                      ) : f.type === 'checkbox' ? (
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData[f.key] || false}
                            onChange={e => setFormData((p: any) => ({ ...p, [f.key]: e.target.checked }))}
                            className="w-4 h-4"
                          />
                          <span className="text-sm text-gray-600">{f.label}</span>
                        </label>
                      ) : (
                        <Input
                          type={f.type}
                          value={formData[f.key] || ''}
                          onChange={e => setFormData((p: any) => ({ ...p, [f.key]: e.target.value }))}
                          required={f.required}
                          className="rounded-sm text-sm"
                          placeholder={f.label}
                        />
                      )}
                    </div>
                  ))}
                  <div className="flex gap-2 pt-2">
                    <Button
                      type="submit"
                      disabled={submitStatus === 'loading'}
                      className="flex-1 rounded-sm font-bold tracking-widest uppercase text-xs"
                      style={{ background: 'var(--gold)', color: 'var(--deep)' }}
                    >
                      {submitStatus === 'loading' ? 'Saving…' : submitStatus === 'done' ? '✓ Saved' : isEditing ? 'Update' : 'Create'}
                    </Button>
                    {isEditing && (
                      <Button type="button" variant="outline" onClick={cancelEdit} className="rounded-sm text-xs">
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* List */}
            <div className="lg:col-span-2 space-y-3">
              {currentData.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-sm border border-dashed border-gray-200">
                  <p className="text-gray-400 text-sm">No items yet. Use the form to add the first one.</p>
                </div>
              ) : currentData.map(item => (
                <Card key={item.id} className="border border-gray-100 shadow-none rounded-sm hover:border-[var(--gold)] transition-colors group">
                  <CardContent className="p-5 flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <ItemPreview tab={activeTab} item={item} />
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <Button variant="ghost" size="icon" onClick={() => startEdit(item)} className="w-8 h-8 text-gray-400 hover:text-gray-900">
                        <Edit2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(activeTab, item.id)} className="w-8 h-8 text-gray-400 hover:text-red-600 hover:bg-red-50">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
