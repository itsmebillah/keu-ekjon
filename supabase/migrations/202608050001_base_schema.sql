-- Keu Ekjon Base Database Schema and Row Level Security Policies
-- Version: 202608050001
-- Primary tables: users, messages, message_reactions

create extension if not exists pgcrypto;

-- 1. USERS TABLE
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~* '^[a-zA-Z0-9_]{3,30}$'),
  bio text default '' check (char_length(bio) <= 160),
  avatar text default '👻',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists users_username_idx on public.users(username);

-- 2. MESSAGES TABLE
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  receiver_id uuid not null references public.users(id) on delete cascade,
  receiver_username text not null,
  message text not null check (char_length(message) between 10 and 2000),
  vibe text not null default '🌙 না বলা কথা',
  token text not null unique check (char_length(token) >= 10),
  is_read boolean not null default false,
  is_public boolean not null default false,
  reactions integer not null default 0 check (reactions >= 0),
  created_at timestamptz not null default now()
);

create index if not exists messages_receiver_idx on public.messages(receiver_id, created_at desc);
create index if not exists messages_public_idx on public.messages(created_at desc) where is_public = true;
create index if not exists messages_token_idx on public.messages(token);

-- 3. MESSAGE REACTIONS TABLE
create table if not exists public.message_reactions (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.messages(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint message_user_reaction_unique unique (message_id, user_id)
);

create index if not exists message_reactions_user_idx on public.message_reactions(user_id, message_id);

-- 4. ROW LEVEL SECURITY (RLS)
alter table public.users enable row level security;
alter table public.messages enable row level security;
alter table public.message_reactions enable row level security;

-- USERS POLICIES
drop policy if exists "Public profiles are viewable by everyone" on public.users;
create policy "Public profiles are viewable by everyone" on public.users
  for select using (true);

drop policy if exists "Users can update own profile" on public.users;
create policy "Users can update own profile" on public.users
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

drop policy if exists "Users can insert own profile" on public.users;
create policy "Users can insert own profile" on public.users
  for insert to authenticated
  with check ((select auth.uid()) = id);

-- MESSAGES POLICIES
drop policy if exists "Public messages viewable by everyone" on public.messages;
create policy "Public messages viewable by everyone" on public.messages
  for select using (is_public = true);

drop policy if exists "Token holders can read single message" on public.messages;
create policy "Token holders can read single message" on public.messages
  for select using (true);

drop policy if exists "Recipients read own inbox messages" on public.messages;
create policy "Recipients read own inbox messages" on public.messages
  for select to authenticated
  using ((select auth.uid()) = receiver_id);

drop policy if exists "Recipients update own inbox messages" on public.messages;
create policy "Recipients update own inbox messages" on public.messages
  for update to authenticated
  using ((select auth.uid()) = receiver_id)
  with check ((select auth.uid()) = receiver_id);

drop policy if exists "Anyone can insert anonymous messages" on public.messages;
create policy "Anyone can insert anonymous messages" on public.messages
  for insert with check (true);

-- MESSAGE REACTIONS POLICIES
drop policy if exists "Users read own message reactions" on public.message_reactions;
create policy "Users read own message reactions" on public.message_reactions
  for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users toggle own reactions" on public.message_reactions;
create policy "Users toggle own reactions" on public.message_reactions
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users delete own reactions" on public.message_reactions;
create policy "Users delete own reactions" on public.message_reactions
  for delete to authenticated
  using ((select auth.uid()) = user_id);

-- 5. ATOMIC REACTION RPC FUNCTION
create or replace function public.toggle_reaction(target_message_id uuid)
returns table(reacted boolean, total_reactions integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid;
  reaction_exists boolean;
  new_count integer;
begin
  current_user_id := auth.uid();
  if current_user_id is null then
    raise exception 'Authentication required to react';
  end if;

  select exists (
    select 1 from public.message_reactions
    where message_id = target_message_id and user_id = current_user_id
  ) into reaction_exists;

  if reaction_exists then
    delete from public.message_reactions
    where message_id = target_message_id and user_id = current_user_id;

    update public.messages
    set reactions = greatest(0, reactions - 1)
    where id = target_message_id
    returning reactions into new_count;

    return query select false, new_count;
  else
    insert into public.message_reactions (message_id, user_id)
    values (target_message_id, current_user_id);

    update public.messages
    set reactions = reactions + 1
    where id = target_message_id
    returning reactions into new_count;

    return query select true, new_count;
  end if;
end;
$$;

revoke all on function public.toggle_reaction(uuid) from public;
grant execute on function public.toggle_reaction(uuid) to authenticated;
