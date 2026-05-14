import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase-admin';

// POST /api/admin/set-role  { idToken, targetUid, role }
// Only callable by an existing admin.
export async function POST(req: NextRequest) {
  try {
    const { idToken, targetUid, role } = await req.json();

    if (!idToken || !targetUid || !role) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const validRoles = ['admin', 'editor'];
    if (!validRoles.includes(role)) {
      return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
    }

    // Verify the caller is an admin
    const decoded = await adminAuth.verifyIdToken(idToken);
    const callerDoc = await adminDb.collection('users').doc(decoded.uid).get();
    const callerRole = callerDoc.exists ? callerDoc.data()?.role : null;
    const isAdmin =
      callerRole === 'admin' ||
      decoded.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL;

    if (!isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Write role to Firestore users collection
    await adminDb.collection('users').doc(targetUid).set(
      { uid: targetUid, role },
      { merge: true }
    );

    // Also set custom claim so the JWT carries the role
    await adminAuth.setCustomUserClaims(targetUid, { role });

    return NextResponse.json({ success: true, uid: targetUid, role });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
