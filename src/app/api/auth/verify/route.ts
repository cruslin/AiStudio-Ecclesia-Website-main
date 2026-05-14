import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase-admin';

export async function POST(req: NextRequest) {
  try {
    const { idToken } = await req.json();
    if (!idToken) return NextResponse.json({ error: 'Missing token' }, { status: 400 });

    const decoded = await adminAuth.verifyIdToken(idToken);

    // Fetch role from Firestore
    const userDoc = await adminDb.collection('users').doc(decoded.uid).get();
    const role = userDoc.exists
      ? userDoc.data()?.role
      : decoded.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL
        ? 'admin'
        : 'user';

    return NextResponse.json({ uid: decoded.uid, email: decoded.email, role });
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }
}
