-- ============================================================
-- ROLL COOKBOOK — Chat message emoji reactions
-- Run this in the Supabase SQL Editor (rollcookbook project)
-- ============================================================

-- One row per (message, user, emoji). Toggling a reaction = delete the row.
create table if not exists public.chat_reactions (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.chat_messages(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  username text not null,
  emoji text not null,
  created_at timestamptz not null default now(),
  unique (message_id, user_id, emoji)
);
