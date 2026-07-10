import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase-admin';
import { FieldValue } from 'firebase-admin/firestore';

// POST /api/admin/seed
// Headers: Authorization: Bearer <idToken>
// Seeds Firestore with initial church data. Admin-only. Uses stable document IDs
// so re-running will not create duplicates (existing docs are left unchanged via { merge: false }).
export async function POST(req: NextRequest) {
  try {
    const authorization = req.headers.get('authorization');
    const idToken = authorization?.startsWith('Bearer ')
      ? authorization.slice(7)
      : null;

    if (!idToken) {
      return NextResponse.json({ error: 'Missing authorization header' }, { status: 401 });
    }

    const decoded = await adminAuth.verifyIdToken(idToken);
    const callerDoc = await adminDb.collection('users').doc(decoded.uid).get();
    const callerRole = callerDoc.exists ? callerDoc.data()?.role : null;
    const isAdmin =
      callerRole === 'admin' ||
      (decoded.role as string | undefined) === 'admin' ||
      decoded.email === process.env.ADMIN_EMAIL;

    if (!isAdmin) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const ts = FieldValue.serverTimestamp();
    let written = 0;
    let skipped = 0;

    // Helper: only write if the document doesn't already exist
    async function seedDoc(
      colPath: string,
      docId: string,
      data: Record<string, unknown>,
      merge = false,
    ) {
      const ref = adminDb.collection(colPath).doc(docId);
      const snap = await ref.get();
      if (snap.exists && !merge) {
        skipped++;
        return;
      }
      await ref.set(data, { merge });
      written++;
    }

    // ── Services ────────────────────────────────────────────────────────────
    const services: Array<{ id: string; data: Record<string, unknown> }> = [
      { id: 'sunday-worship', data: { title: 'Sunday Worship',     time: 'Sundays | 8:00 AM',  description: 'A corporate time of Word, worship and communion with the Spirit.', icon: 'Sunrise',  order: 1 } },
      { id: 'word-and-prayer', data: { title: 'Word & Prayer',      time: 'Tuesdays | 6:30 PM', description: 'Mid-week deep dive into the Word and corporate intercession.',      icon: 'BookOpen', order: 2 } },
      { id: 'cith',            data: { title: 'Church in the House', time: 'Varies by Hub',      description: 'Intimate fellowship in homes across cities. Find a hub near you.',  icon: 'Home',     order: 3 } },
      { id: 'kingdom-kids',    data: { title: 'Kingdom Kids',        time: 'Sundays | 8:00 AM',  description: 'A vibrant Word-based programme for children aged 4–12.',            icon: 'Star',     order: 4 } },
    ];
    for (const s of services) await seedDoc('services', s.id, s.data);

    // ── Announcements ────────────────────────────────────────────────────────
    const announcements: Array<{ id: string; data: Record<string, unknown> }> = [
      { id: 'kingdom-advance-2026', data: { title: 'Kingdom Advance Conference 2026', date: 'June 2026',  body: 'Our annual conference is coming! Three days of Word, worship and prophetic ministry. Registration opens soon.', createdAt: ts } },
      { id: 'cith-leader-training', data: { title: 'CITH Leader Training',            date: 'May 2026',   body: 'All hub leaders are invited to the quarterly training and alignment meeting. Venue TBA.',                       createdAt: ts } },
      { id: 'ambassador-series',    data: { title: 'New Ambassador Series Begins',    date: 'April 2026', body: 'A six-week discipleship series launching Sunday. Bring a friend and grow deeper in the Word.',               createdAt: ts } },
    ];
    for (const a of announcements) await seedDoc('announcements', a.id, a.data);

    // ── CITH Hubs ────────────────────────────────────────────────────────────
    const hubs: Array<{ id: string; data: Record<string, unknown> }> = [
      { id: 'harmony-hub', data: { name: 'Harmony Hub', area: 'Lekki Phase 1, Lagos',   leader: 'Bro. Samuel Adeyemi', phone: '+234 803 000 0001', day: 'Thursdays 6:00 PM', members: 12 } },
      { id: 'grace-hub',   data: { name: 'Grace Hub',   area: 'Wuse 2, Abuja',          leader: 'Sis. Funke Okafor',   phone: '+234 809 000 0002', day: 'Tuesdays 7:00 PM',  members: 8  } },
      { id: 'faith-hub',   data: { name: 'Faith Hub',   area: 'GRA, Port Harcourt',     leader: 'Bro. Emmanuel Eze',   phone: '+234 807 000 0003', day: 'Fridays 5:30 PM',   members: 15 } },
    ];
    for (const h of hubs) await seedDoc('hubs', h.id, h.data);

    // ── Featured message ─────────────────────────────────────────────────────
    await seedDoc('messages', 'walking-in-dominion', {
      title:       'Walking in Dominion',
      speaker:     'Bro. Victor Oluwadamilare',
      date:        'May 11, 2026',
      duration:    '52 mins',
      thumbnail:   '',
      videoUrl:    '',
      description: 'A powerful teaching on kingdom authority and what it means to walk in the dominion God has granted every believer.',
      isLatest:    true,
    });

    // ── Site config (always merge so partial updates are safe) ───────────────
    await seedDoc('site_config', 'main', {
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
    }, /* merge= */ true);

    return NextResponse.json({
      success: true,
      message: `Seed complete. ${written} document(s) written, ${skipped} already existed and were skipped.`,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
