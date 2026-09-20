-- Roll Cookbook: public-room chat notification opt-ins
-- Run in Supabase SQL Editor.
-- Adds a column to track which users opted into push notifications for a public chat room.
-- Private rooms ignore this column (they notify all members by default).

ALTER TABLE chat_rooms
  ADD COLUMN IF NOT EXISTS notify_members text[] DEFAULT '{}';
