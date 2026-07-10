import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase-admin';

export async function POST(req: NextRequest) {
  try {
    const authorization = req.headers.get('authorization');
    const idToken = authorization?.startsWith('Bearer ')
      ? authorization.slice(7)
      : null;

    if (!idToken) return NextResponse.json({ error: 'Missing token' }, { status: 400 });

    const decoded = await adminAuth.verifyIdToken(idToken);

    // Prefer custom claim set by set-role route; fall back to Firestore doc; then env var
    const claimRole = decoded.role as string | undefined;
    if (claimRole) {
      return NextResponse.json({ uid: decoded.uid, email: decoded.email, role: claimRole });
    }

    const userDoc = await adminDb.collection('users').doc(decoded.uid).get();
    const role = userDoc.exists
      ? userDoc.data()?.role
      : decoded.email === process.env.ADMIN_EMAIL
        ? 'admin'
        : 'user';

    return NextResponse.json({ uid: decoded.uid, email: decoded.email, role });
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }
}
