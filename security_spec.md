# GoGermany Firestore Security Specification

## 1. Data Invariants

1. **Identity Binding**: A document at `/users/{uid}` can only be created by the authenticated, email-verified user whose `request.auth.uid == uid` and whose `incoming().uid == uid` and `incoming().email.lower() == request.auth.token.email.lower()`, OR restored as a pending learner (`role == 'teilnehmer'`, `status == 'pending'`, `allowedLevels == []`) by an allowlisted lecturer (`isDozent()`).
2. **No Self-Escalation**: Only users whose verified `request.auth.token.email` is explicitly in the Dozent allowlist (`prof.khalid.de@gmail.com`, `khalid@example.com`) may hold `role == 'dozent'`. All other users may only create documents with `role == 'teilnehmer'`, and `role` is strictly immutable on updates.
3. **Admin Approval & Per-Level Unlock Gate (`status` + `allowedLevels`)**:
   - Every non-lecturer account (`role == 'teilnehmer'`) MUST be created with `status == 'pending'` and empty `allowedLevels` (`size() == 0`). Students cannot self-approve to `'active'` or self-unlock CEFR levels A1–C2.
   - Only an allowlisted lecturer (`isDozent()`) may transition a student's `status` between `'pending'`, `'active'`, `'paused'`, `'rejected'`, and `'deleted'`, or modify `allowedLevels` (`['A1','A2','B1','B2','C1','C2']`).
   - Non-lecturer owners may ONLY update their profile or learning progress when `existing().status == 'active'` (blocking pending, paused, rejected, or soft-deleted accounts from writing data).
4. **PII Isolation**: User documents contain PII (`email`, `name`, `photoURL`). Single-document `get` is strictly restricted to the document owner (`isOwner(uid)`) or an allowlisted lecturer (`isDozent()`). Collection `list` is strictly restricted to `isDozent()`.
5. **Immutable Audit Fields**: `uid`, `email`, `role`, and `createdAt` cannot be modified after creation. `createdAt == request.time` on creation and `updatedAt == request.time` on creation and every update.
6. **Bounded Sizes & Strict Keys**: Every string field enforces explicit `.size()` limits, every array enforces `.size() <= MAX`, document IDs enforce `^[a-zA-Z0-9_\-]+$` (<= 128 chars), and unknown ("shadow") keys are rejected via `hasOnly()`.
7. **Default Deny**: Every unmatched path is denied (`match /{document=**} { allow read, write: if false; }`).

## 2. The "Dirty Dozen+" Payloads (All Must Result in PERMISSION_DENIED)

1. **Unauthenticated Read**: `GET /users/uid_student_1` with `auth = null`.
2. **Cross-User PII Read**: `GET /users/uid_student_2` as `uid_student_1` (`role: 'teilnehmer'`).
3. **Student Listing All Users**: `LIST /users` as `uid_student_1` (`role: 'teilnehmer'`).
4. **Self-Assigned Dozent Role**: `CREATE /users/uid_attacker` with `role: 'dozent'` by non-allowlisted email `attacker@example.com`.
5. **Role Privilege Escalation on Update**: `UPDATE /users/uid_student_1` setting `role: 'dozent'` by owner `uid_student_1`.
6. **Self-Approval on Registration**: `CREATE /users/uid_student_new` with `role: 'teilnehmer'` and `status: 'active'` (or omitting `status`).
7. **Self-Unlocking Levels on Create or Update**: `CREATE` or `UPDATE /users/uid_student_1` by student setting `allowedLevels: ['A1', 'B2']`.
8. **Self-Approval on Update**: `UPDATE /users/uid_student_pending` by owner attempting to change `status` from `'pending'` or `'deleted'` to `'active'`.
9. **Unapproved Account Write**: `UPDATE /users/uid_student_pending` by owner with `existing().status != 'active'` attempting to update `progressMap` or `name`.
10. **Unverified Email Spoofing**: `CREATE /users/uid_spoof` with `email: 'prof.khalid.de@gmail.com'`, `role: 'dozent'`, `email_verified: false`.
11. **Shadow Field Injection**: `CREATE /users/uid_student_1` with extra ghost field `isSuperAdmin: true`.
12. **Forged UID / Identity Spoofing**: `CREATE /users/uid_student_1` with `incoming().uid = 'uid_other'`.
13. **Client-Forged Timestamp**: `CREATE /users/uid_student_1` with `createdAt: Timestamp(2020-01-01)` instead of `request.time`.
14. **Immutable Field Tampering**: `UPDATE /users/uid_student_1` altering `createdAt` or `email`.
15. **Value Poisoning / Resource Exhaustion**: `UPDATE /users/uid_student_1` setting `name` to a 500-character string or `allowedLevels` to `['HACK']` / > 6 items.
16. **Student Modifying Lecturer-Only Fields**: `UPDATE /users/uid_student_1` by active owner trying to modify `status`, `allowedLevels`, or `notes`.
17. **Unauthenticated Chatbot Knowledge Read**: `GET` or `LIST /chatbot_knowledge` with `auth = null`.
18. **Student Mutating Chatbot Knowledge**: `CREATE`, `UPDATE`, or `DELETE /chatbot_knowledge/entry_1` as `uid_student_1` (`role: 'teilnehmer'`).
19. **Student Reading Unpublished Knowledge Draft**: `GET /chatbot_knowledge/draft_1` with `published == false` as `uid_student_1`.
20. **Student Reading FAQ Analytics**: `GET` or `LIST /chatbot_faq_logs` as `uid_student_1` (only `isDozent()` may read/list/delete FAQ logs).
21. **Spoofed UID in FAQ Log**: `CREATE /chatbot_faq_logs/log_1` by `uid_student_1` with `incoming().uid = 'uid_student_2'`.
22. **Oversized or Client-Timestamped FAQ Log**: `CREATE /chatbot_faq_logs/log_1` with `questionPreview` > 200 chars or `createdAt != request.time`, or attempting `UPDATE` on an existing FAQ log.
23. **Student Authoring/Deleting Custom Exams**: `CREATE`, `UPDATE`, or `DELETE /exam_center_exams/exam_1` as `uid_student_1` (strictly restricted to `isDozent()`).
24. **Unpublished Exam Leak**: `GET` or `LIST /exam_center_exams/draft_1` with `published == false` by non-dozent user.
25. **Cross-User Exam Attempt Read**: `GET /exam_center_attempts/attempt_other` as `uid_student_1` where `resource.data.uid == 'uid_student_2'`.
26. **Exam Attempt Tampering / Spoofed UID**: `CREATE /exam_center_attempts/att_1` with `incoming().uid != request.auth.uid`, invalid provider (`'testdaf'`), or `UPDATE` on an existing immutable attempt.
27. **Non-Admin Reading Live Visits**: `GET` or `LIST /site_visits` as unauthenticated guest or `uid_student_1` (`role: 'teilnehmer'`). Only `isDozent()` may read, list, or delete `site_visits`.
28. **Spoofed Registered/Admin Role in Site Visit**: `CREATE /site_visits/vis_evt_1` by unauthenticated guest with `isRegistered: true` or `userRole: 'admin'`, or by `uid_student_1` with `userRole: 'admin'` or `uid: 'uid_other'`.
29. **Mutating Immutable Site Visit or Forged Timestamp**: `UPDATE /site_visits/vis_evt_1` by anyone (including admin), or `CREATE` with `createdAt != request.time` or shadow field `rawIp: '1.2.3.4'`.
30. **Tampering with Public Visitor Stats**: `UPDATE /site_settings/visitor_stats` by guest attempting to set `totalVisits: 999999`, decrement `totalVisits`, roll `todayKey` backwards, or inject unknown keys.
31. **Non-Admin Accessing Live Monitoring Settings**: `GET`, `CREATE`, or `UPDATE /site_settings/live_monitoring` as guest or `uid_student_1`.

