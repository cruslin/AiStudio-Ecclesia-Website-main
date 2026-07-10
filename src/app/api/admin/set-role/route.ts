import { NextRequest, NextResponse } from 'next/server';
import { adminAuth, adminDb } from '@/lib/firebase-admin';

// POST /api/admin/set-role
// Headers: Authorization: Bearer <idToken>
// Body: { targetUid, role }
// Only callable by an existing admin.
export async function POST(req: NextRequest) {
  try {
    const authorization = req.headers.get('authorization');
    const idToken = authorization?.startsWith('Bearer ')
      ? authorization.slice(7)
      : null;

    if (!idToken) {
      return NextResponse.json({ error: 'Missing authorization header' }, { status: 401 });
    }

    const { targetUid, role } = await req.json();

    if (!targetUid || !role) {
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
      (decoded.role as string | undefined) === 'admin' ||
      decoded.email === process.env.ADMIN_EMAIL;

    if (!isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Write role to Firestore users collection
    await adminDb.collection('users').doc(targetUid).set(
      { uid: targetUid, role },
      { merge: true }
    );

    // Set custom claim so the JWT carries the role going forward
    await adminAuth.setCustomUserClaims(targetUid, { role });

    return NextResponse.json({ success: true, uid: targetUid, role });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
