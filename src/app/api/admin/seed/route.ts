import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';

// POST /api/admin/seed  { idToken }
// Seeds Firestore with initial church data. Admin-only.
export async function POST(req: NextRequest) {
  try {
    const { idToken } = await req.json();
    const decoded = await adminAuth.verifyIdToken(idToken);
    const callerDoc = await adminDb.collection('users').doc(decoded.uid).get();
    const callerRole = callerDoc.exists ? callerDoc.data()?.role : null;
    const isAdmin =
      callerRole === 'admin' ||
      decoded.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL;

    if (!isAdmin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const batch = adminDb.batch();
    const ts = FieldValue.serverTimestamp();

    // Services
    const services = [
      { title: 'Sunday Worship',     time: 'Sundays | 8:00 AM',       description: 'A corporate time of Word, worship and communion with the Spirit.', icon: 'Sunrise',     order: 1 },
      { title: 'Word & Prayer',       time: 'Tuesdays | 6:30 PM',      description: 'Mid-week deep dive into the Word and corporate intercession.',      icon: 'BookOpen',    order: 2 },
      { title: 'Church in the House', time: 'Varies by Hub',           description: 'Intimate fellowship in homes across cities. Find a hub near you.',  icon: 'Home',        order: 3 },
      { title: 'Kingdom Kids',        time: 'Sundays | 8:00 AM',       description: 'A vibrant Word-based programme for children aged 4–12.',            icon: 'Star',        order: 4 },
    ];
    for (const s of services) {
      batch.set(adminDb.collection('services').doc(), s);
    }

    // Announcements
    const announcements = [
      { title: 'Kingdom Advance Conference 2026', date: 'June 2026',  body: 'Our annual conference is coming! Three days of Word, worship and prophetic ministry. Registration opens soon.', createdAt: ts },
      { title: 'CITH Leader Training',            date: 'May 2026',   body: 'All hub leaders are invited to the quarterly training and alignment meeting. Venue TBA.',                       createdAt: ts },
      { title: 'New Ambassador Series Begins',    date: 'April 2026', body: 'A six-week discipleship series launching Sunday. Bring a friend and grow deeper in the Word.',               createdAt: ts },
    ];
    for (const a of announcements) {
      batch.set(adminDb.collection('announcements').doc(), a);
    }

    // CITH Hubs
    const hubs = [
      { name: 'Harmony Hub', area: 'Lekki Phase 1, Lagos',   leader: 'Bro. Samuel Adeyemi', phone: '+234 803 000 0001', day: 'Thursdays 6:00 PM', members: 12 },
      { name: 'Grace Hub',   area: 'Wuse 2, Abuja',          leader: 'Sis. Funke Okafor',   phone: '+234 809 000 0002', day: 'Tuesdays 7:00 PM',  members: 8  },
      { name: 'Faith Hub',   area: 'GRA, Port Harcourt',     leader: 'Bro. Emmanuel Eze',   phone: '+234 807 000 0003', day: 'Fridays 5:30 PM',   members: 15 },
    ];
    for (const h of hubs) {
      batch.set(adminDb.collection('hubs').doc(), h);
    }

    // Featured message
    const messageRef = adminDb.collection('messages').doc();
    batch.set(messageRef, {
      title:       'Walking in Dominion',
      speaker:     'Bro. Victor Oluwadamilare',
      date:        'May 11, 2026',
      duration:    '52 mins',
      thumbnail:   '',
      videoUrl:    '',
      description: 'A powerful teaching on kingdom authority and what it means to walk in the dominion God has granted every believer.',
      isLatest:    true,
    });

    // Site config
    batch.set(adminDb.collection('site_config').doc('main'), {
      heroBadge:       'Apostolic · Prophetic · Kingdom',
      heroTitle:       'Welcome Home',
      heroSubtitle:    'Word, Kingdom and Worship.',
      livestreamUrl:   '',
      livestreamTitle: 'Join Live',
      footerAddress:   'Abuja, Nigeria',
      footerEmail:     'hello@theecclesiaembassy.org',
      footerPhone:     '+234 XXX XXX XXXX',
      youtubeUrl:      '',
      instagramUrl:    '',
      facebookUrl:     '',
    }, { merge: true });

    await batch.commit();

    return NextResponse.json({ success: true, message: 'Seed data written successfully.' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
