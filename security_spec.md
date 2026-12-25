# Firestore Security Specification

## Data Invariants
1. Public portfolio content (`projects`, `services`, `skills`, `experience`, `testimonials`, `settings/general`, `settings/deleted_records`) is readable by anyone so all visitors see live updates in real time, and writable strictly by the verified admin (`request.auth.token.email == 'vkalvaro1005@gmail.com'` with `request.auth.token.email_verified == true` or an entry in `/admins/{uid}`).
2. Enquiries (`enquiries`) may be created by any visitor submitting the contact form with `status == 'New'` and `read == false`, and may only be read (`get`/`list`), updated, or deleted by the verified admin (preventing PII leaks to other visitors).
3. Document IDs must match `^[a-zA-Z0-9_-]+$` and be <= 128 characters.
4. All creates must set `createdAt == request.time` and `updatedAt == request.time`; all updates must preserve `createdAt == existing().createdAt` and set `updatedAt == request.time`.
5. No unvalidated shadow fields are permitted (`keys().hasOnly(...)` on create and `affectedKeys().hasOnly(...)` on update).

## Dirty Dozen Payloads (Must All Return PERMISSION_DENIED)
1. Unauthenticated write to `/projects/test-proj`
2. Authenticated non-admin (`other@gmail.com`) write to `/projects/test-proj`
3. Spoofed admin email (`vkalvaro1005@gmail.com` with `email_verified: false`) write to `/projects/test-proj`
4. Shadow field injection (`{ ...validProject, isAdmin: true }`) on `/projects/test-proj`
5. Client-forged `updatedAt` timestamp (`updatedAt: "2020-01-01"`) on `/projects/test-proj`
6. Mutating `createdAt` during update on `/projects/test-proj`
7. Oversized path variable ID (`a`.repeat(200)) or invalid chars (`proj/../../bad`)
8. Unbounded string poisoning (`title: "x".repeat(5000)`) on `/projects/test-proj`
9. Visitor trying to `get` or `list` `/enquiries` (PII leak)
10. Visitor creating an enquiry with spoofed `status: "Completed"` or `read: true`
11. Unauthenticated user deleting `/services/website-development`
12. Non-admin updating `/settings/general`
