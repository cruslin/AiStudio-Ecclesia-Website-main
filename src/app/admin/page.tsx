'use client';

import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, db, googleProvider } from '@/lib/firebase';
import { useAuth } from '@/components/AuthProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Trash2, Edit2, LogOut, LayoutDashboard, Calendar, MessageSquare, List } from 'lucide-react';

export default function AdminDashboard() {
  const { user, role, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('services');
  const [services, setServices] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  
  // Form States
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (!user || role !== 'admin') return;

    const qServices = query(collection(db, 'services'), orderBy('order', 'asc'));
    const unsubServices = onSnapshot(qServices, (snapshot) => {
      setServices(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const qEvents = query(collection(db, 'events'), orderBy('date', 'desc'));
    const unsubEvents = onSnapshot(qEvents, (snapshot) => {
      setEvents(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const qMessages = query(collection(db, 'messages'), orderBy('date', 'desc'));
    const unsubMessages = onSnapshot(qMessages, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubServices();
      unsubEvents();
      unsubMessages();
    };
  }, [user, role]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await updateDoc(doc(db, activeTab, isEditing), formData);
        setIsEditing(null);
      } else {
        await addDoc(collection(db, activeTab), formData);
      }
      setFormData({});
    } catch (error) {
      console.error("Submission failed:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this item?")) {
      try {
        await deleteDoc(doc(db, activeTab, id));
      } catch (error) {
        console.error("Deletion failed:", error);
      }
    }
  };

  if (loading) return <div className="pt-40 text-center">Loading...</div>;

  if (!user || role !== 'admin') {
    return (
      <div className="pt-40 pb-24 px-6 flex flex-col items-center justify-center min-h-[60vh]">
        <Badge className="mb-4">Restricted Access</Badge>
        <h1 className="text-4xl font-black mb-8">ADMIN PORTAL</h1>
        <p className="text-gray-500 mb-8 max-w-md text-center">
          This area is reserved for church administrators. Please sign in with an authorized account to manage content.
        </p>
        <Button onClick={handleLogin} size="lg" className="rounded-full px-12">
          Sign In with Google
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black tracking-tight">DASHBOARD</h1>
            <p className="text-gray-500">Manage your church's digital presence</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="font-bold text-sm">{user.displayName}</p>
              <p className="text-xs text-gray-400">{user.email}</p>
            </div>
            <Button variant="outline" size="icon" onClick={handleLogout} className="rounded-full">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <Tabs defaultValue="services" onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-white p-1 rounded-full border border-gray-200 h-auto flex-wrap justify-start">
            <TabsTrigger value="services" className="rounded-full px-6 py-2 data-[state=active]:bg-black data-[state=active]:text-white">
              <List className="w-4 h-4 mr-2" /> Services
            </TabsTrigger>
            <TabsTrigger value="events" className="rounded-full px-6 py-2 data-[state=active]:bg-black data-[state=active]:text-white">
              <Calendar className="w-4 h-4 mr-2" /> Events
            </TabsTrigger>
            <TabsTrigger value="messages" className="rounded-full px-6 py-2 data-[state=active]:bg-black data-[state=active]:text-white">
              <MessageSquare className="w-4 h-4 mr-2" /> Messages
            </TabsTrigger>
          </TabsList>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Column */}
            <Card className="lg:col-span-1 h-fit border-none shadow-sm rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {isEditing ? <Edit2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  {isEditing ? 'Edit Item' : 'Add New Item'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {activeTab === 'services' && (
                    <>
                      <Input placeholder="Service Title" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required />
                      <Input placeholder="Time (e.g. Sundays | 9:00 AM)" value={formData.time || ''} onChange={e => setFormData({...formData, time: e.target.value})} required />
                      <Textarea placeholder="Description" value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} required />
                      <Input placeholder="Icon Name (Lucide)" value={formData.icon || ''} onChange={e => setFormData({...formData, icon: e.target.value})} required />
                      <Input type="number" placeholder="Order" value={formData.order || ''} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})} required />
                    </>
                  )}
                  {activeTab === 'events' && (
                    <>
                      <Input placeholder="Event Title" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required />
                      <Input placeholder="Date" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} required />
                      <Input placeholder="Time" value={formData.time || ''} onChange={e => setFormData({...formData, time: e.target.value})} required />
                      <Input placeholder="Location" value={formData.location || ''} onChange={e => setFormData({...formData, location: e.target.value})} required />
                      <Input placeholder="Category" value={formData.category || ''} onChange={e => setFormData({...formData, category: e.target.value})} required />
                      <Input placeholder="Image URL" value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} required />
                    </>
                  )}
                  {activeTab === 'messages' && (
                    <>
                      <Input placeholder="Message Title" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required />
                      <Input placeholder="Speaker" value={formData.speaker || ''} onChange={e => setFormData({...formData, speaker: e.target.value})} required />
                      <Input placeholder="Date" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} required />
                      <Input placeholder="Thumbnail URL" value={formData.thumbnail || ''} onChange={e => setFormData({...formData, thumbnail: e.target.value})} required />
                      <Input placeholder="Video URL" value={formData.videoUrl || ''} onChange={e => setFormData({...formData, videoUrl: e.target.value})} />
                      <div className="flex items-center gap-2">
                        <input type="checkbox" checked={formData.isLatest || false} onChange={e => setFormData({...formData, isLatest: e.target.checked})} />
                        <label className="text-sm">Featured Latest Message</label>
                      </div>
                    </>
                  )}
                  <div className="flex gap-2 pt-4">
                    <Button type="submit" className="flex-1 rounded-xl">
                      {isEditing ? 'Update' : 'Create'}
                    </Button>
                    {isEditing && (
                      <Button type="button" variant="outline" onClick={() => {setIsEditing(null); setFormData({});}} className="rounded-xl">
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* List Column */}
            <div className="lg:col-span-2 space-y-4">
              {activeTab === 'services' && services.map(item => (
                <Card key={item.id} className="border-none shadow-sm rounded-2xl overflow-hidden group">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                        <List className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-xs text-gray-400">{item.time}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" onClick={() => {setIsEditing(item.id); setFormData(item);}} className="rounded-full">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="rounded-full text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {activeTab === 'events' && events.map(item => (
                <Card key={item.id} className="border-none shadow-sm rounded-2xl overflow-hidden group">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src={item.image} className="w-16 h-12 object-cover rounded-lg" alt="" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-xs text-gray-400">{item.date} • {item.location}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" onClick={() => {setIsEditing(item.id); setFormData(item);}} className="rounded-full">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="rounded-full text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {activeTab === 'messages' && messages.map(item => (
                <Card key={item.id} className="border-none shadow-sm rounded-2xl overflow-hidden group">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src={item.thumbnail} className="w-16 h-12 object-cover rounded-lg" alt="" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-xs text-gray-400">{item.speaker} • {item.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" onClick={() => {setIsEditing(item.id); setFormData(item);}} className="rounded-full">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(item.id)} className="rounded-full text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {(activeTab === 'services' ? services : activeTab === 'events' ? events : messages).length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                  <p className="text-gray-400">No items found in this category.</p>
                </div>
              )}
            </div>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
