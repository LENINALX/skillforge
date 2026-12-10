-- SkillForge: ejecutar completo en Supabase > SQL Editor
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  username text,
  xp int not null default 0,
  level int not null default 1
);

create table if not exists missions (
  id serial primary key,
  title text not null,
  description text,
  category text,
  difficulty text,
  xp int not null
);

create table if not exists user_missions (
  user_id uuid references profiles(id) on delete cascade,
  mission_id int references missions(id),
  completed_at timestamptz default now(),
  primary key (user_id, mission_id)
);

create or replace function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)));
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

create or replace function complete_mission(p_mission_id int) returns void
language plpgsql security definer set search_path = public as $$
declare m_xp int;
begin
  select xp into m_xp from missions where id = p_mission_id;
  insert into user_missions (user_id, mission_id) values (auth.uid(), p_mission_id);
  update profiles
    set xp = xp + m_xp, level = 1 + (xp + m_xp) / 1000
    where id = auth.uid();
end $$;

alter table profiles enable row level security;
alter table missions enable row level security;
alter table user_missions enable row level security;

drop policy if exists "ver perfiles" on profiles;
drop policy if exists "ver misiones" on missions;
drop policy if exists "ver mis misiones" on user_missions;
drop policy if exists "editar mi perfil" on profiles;
create policy "ver perfiles" on profiles for select using (true);
create policy "ver misiones" on missions for select using (true);
create policy "ver mis misiones" on user_missions for select using (auth.uid() = user_id);
-- Solo se permite cambiar el nombre desde el cliente; el XP solo cambia con complete_mission()
revoke update on profiles from anon, authenticated;
grant update (username) on profiles to authenticated;
create policy "editar mi perfil" on profiles for update using (auth.uid() = id);

alter publication supabase_realtime add table profiles;

insert into missions (title, description, category, difficulty, xp) values
('Introducción a la Programación', 'Aprende los fundamentos con retos prácticos.', 'Programación', 'Principiante', 100),
('Variables y funciones', 'Escribe tu primer código funcional.', 'Programación', 'Principiante', 150),
('Bases de Datos con Supabase', 'Gestiona datos y crea tu propia app.', 'Bases de datos', 'Intermedio', 250),
('Consultas SQL', 'Domina SELECT, JOIN y filtros.', 'Bases de datos', 'Intermedio', 300),
('IA en tus proyectos', 'Integra inteligencia artificial en tus apps.', 'IA', 'Avanzado', 500),
('Prompt Engineering', 'Escribe prompts que dan resultados.', 'IA', 'Avanzado', 450);
