# Mithilanetwork Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Catch-All**: Every document path not explicitly matched is denied (`allow read, write: if false;`).
2. **Public vs. PII Separation**: `/notices/{noticeId}` contains strictly public institutional notice metadata with no personal email/phone PII. Student profiles (`/users/{userId}`), personal bookmarks, RTI drafts, and feedback tickets contain PII and are strictly isolated to the owning `request.auth.uid` or verified Admin.
3. **RBAC Admin Gate**: Only verified users matching the bootstrapped admin email (`rajatjha81020@gmail.com` with `email_verified == true`) or listed in `/admins/{uid}` may publish/edit/delete public notices or update feedback ticket statuses.
4. **Master Gate for Subcollections**: Bookmarks and RTI drafts under `/users/{userId}/...` verify parent `/users/{userId}` existence on creation and verify `userId == request.auth.uid`.
5. **Temporal Integrity & Immutability**: `createdAt` and `updatedAt` must equal `request.time` on creation; `createdAt` and `uid`/`userId`/`authorUid` are immutable on updates; `feedback.status` locks once `Resolved`.

## 2. Adversarial Test Matrix (Dirty Dozen)
1. **Unauthenticated Notice Create**: Unauthenticated client posts to `/notices/n1` -> `PERMISSION_DENIED`.
2. **Non-Admin Notice Create**: Signed-in student writes to `/notices/n1` -> `PERMISSION_DENIED`.
3. **Spoofed Admin Email (Unverified)**: User with `email_verified: false` attempts admin write -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Profile**: User creates `/users/{uid}` with extra `isAdmin: true` field -> `PERMISSION_DENIED` (`hasOnly`).
5. **Cross-User Profile Read**: User A reads `/users/{userB}` -> `PERMISSION_DENIED`.
6. **Blanket User List Query**: Non-admin runs `list` on `/users` -> `PERMISSION_DENIED`.
7. **Orphan Bookmark Without Profile**: User creates `/users/{uid}/bookmarks/b1` before `/users/{uid}` exists -> `PERMISSION_DENIED`.
8. **ID Poisoning**: Client writes document with 300-char ID or invalid characters (`../evil`) -> `PERMISSION_DENIED` (`isValidId`).
9. **Client-Forged Timestamp**: Client submits `createdAt: "2020-01-01"` instead of `serverTimestamp()` -> `PERMISSION_DENIED`.
10. **Feedback Status Bypass**: Student creates `/feedback/t1` with `status: "Resolved"` -> `PERMISSION_DENIED`.
11. **Terminal State Mutation**: Admin or user tries to overwrite `status` after ticket is `Resolved` (non-admin) or student tries to mutate another user's ticket -> `PERMISSION_DENIED`.
12. **Unscoped Feedback List**: Signed-in student queries `/feedback` without filtering `where('userId', '==', uid)` -> `PERMISSION_DENIED`.
