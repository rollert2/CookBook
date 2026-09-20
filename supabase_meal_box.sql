-- ============================================================
-- ROLL COOKBOOK — Meal Box
-- Run this in the Supabase SQL Editor (rollcookbook project)
-- Stores curated meal box recipe cards (added by rollert2 via
-- the recipe detail "Meal Box" button). Users browse these on
-- the Discover tab and add any to their own cookbook.
--
-- IMPORTANT: When the editor asks "Run without RLS" vs
-- "Run and enable RLS", choose "Run without RLS" (the app uses
-- JS-level query filters, not Row Level Security).
-- ============================================================

create table if not exists public.meal_box (
  id uuid primary key default gen_random_uuid(),
  recipe_data jsonb not null,
  added_by text,
  created_at timestamptz not null default now()
);
