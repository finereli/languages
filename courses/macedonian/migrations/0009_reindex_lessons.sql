-- Module ids were 0-based (m0-m7) while the UI has always shown them
-- 1-based ("1. Reading Macedonian" through "8. Being Macedonian"). The
-- content, worker, and app code were all reindexed to match (m0->m1,
-- m1->m2, ..., m7->m8; lesson-in-module numbers were already correct,
-- only the module digit shifts). This migration applies the same shift
-- to lesson ids already stored for real users, so existing progress
-- isn't orphaned by the rename.
--
-- Descending order (m7->m8 first, m0->m1 last) so a row already shifted
-- in this migration (e.g. m0l3 -> m1l3) is never re-matched by a later
-- statement targeting the id it was just given (m1l% -> m2l%).

UPDATE lesson_progress SET lesson_id = 'm8' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm7l%';
UPDATE lesson_progress SET lesson_id = 'm7' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm6l%';
UPDATE lesson_progress SET lesson_id = 'm6' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm5l%';
UPDATE lesson_progress SET lesson_id = 'm5' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm4l%';
UPDATE lesson_progress SET lesson_id = 'm4' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm3l%';
UPDATE lesson_progress SET lesson_id = 'm3' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm2l%';
UPDATE lesson_progress SET lesson_id = 'm2' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm1l%';
UPDATE lesson_progress SET lesson_id = 'm1' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm0l%';

UPDATE item_attempts SET lesson_id = 'm8' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm7l%';
UPDATE item_attempts SET lesson_id = 'm7' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm6l%';
UPDATE item_attempts SET lesson_id = 'm6' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm5l%';
UPDATE item_attempts SET lesson_id = 'm5' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm4l%';
UPDATE item_attempts SET lesson_id = 'm4' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm3l%';
UPDATE item_attempts SET lesson_id = 'm3' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm2l%';
UPDATE item_attempts SET lesson_id = 'm2' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm1l%';
UPDATE item_attempts SET lesson_id = 'm1' || substr(lesson_id, 3) WHERE lesson_id LIKE 'm0l%';
