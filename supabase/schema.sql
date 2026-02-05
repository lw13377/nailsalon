-- ============================================
-- Nail Salon Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- 1. Profiles table (extends Supabase auth.users)
-- ============================================
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  phone text,
  role text default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================
-- 2. Services table
-- ============================================
create table public.services (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  description text,
  duration_minutes integer not null default 30,
  price decimal(10,2) not null,
  category text not null check (category in ('manicure', 'pedicure', 'gel', 'acrylic', 'nail_art', 'combo')),
  image_url text,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- ============================================
-- 3. Technicians table
-- ============================================
create table public.technicians (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  bio text,
  specialty text,
  image_url text,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- ============================================
-- 4. Appointments table
-- ============================================
create table public.appointments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete set null,
  service_id uuid references public.services(id) on delete set null,
  technician_id uuid references public.technicians(id) on delete set null,
  appointment_date date not null,
  start_time time not null,
  end_time time not null,
  status text default 'confirmed' check (status in ('confirmed', 'cancelled', 'completed', 'no_show')),
  notes text,
  customer_name text,
  customer_email text,
  customer_phone text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Prevent double booking: unique constraint on technician + date + time overlap
-- We use a function + trigger approach for flexible overlap detection
create or replace function public.check_booking_conflict()
returns trigger as $$
begin
  if exists (
    select 1 from public.appointments
    where technician_id = new.technician_id
      and appointment_date = new.appointment_date
      and status not in ('cancelled')
      and id != coalesce(new.id, uuid_generate_v4())
      and (
        (new.start_time >= start_time and new.start_time < end_time)
        or (new.end_time > start_time and new.end_time <= end_time)
        or (new.start_time <= start_time and new.end_time >= end_time)
      )
  ) then
    raise exception 'This time slot is already booked for the selected technician.';
  end if;
  return new;
end;
$$ language plpgsql;

create trigger prevent_double_booking
  before insert or update on public.appointments
  for each row execute procedure public.check_booking_conflict();

-- ============================================
-- 5. Contact messages table
-- ============================================
create table public.contact_messages (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  phone text,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- ============================================
-- Row Level Security (RLS)
-- ============================================

alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.technicians enable row level security;
alter table public.appointments enable row level security;
alter table public.contact_messages enable row level security;

-- Profiles: users can read/update their own profile, admins can read all
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Services: anyone can read, only admins can modify
create policy "Anyone can view active services"
  on public.services for select
  using (true);

create policy "Admins can manage services"
  on public.services for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Technicians: anyone can read, only admins can modify
create policy "Anyone can view active technicians"
  on public.technicians for select
  using (true);

create policy "Admins can manage technicians"
  on public.technicians for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Appointments: authenticated users can check availability, users see own details, admins see all
create policy "Authenticated users can check availability"
  on public.appointments for select
  using (auth.uid() is not null);

create policy "Users can view own appointments"
  on public.appointments for select
  using (auth.uid() = user_id);

create policy "Users can create appointments"
  on public.appointments for insert
  with check (auth.uid() = user_id);

create policy "Users can update own appointments"
  on public.appointments for update
  using (auth.uid() = user_id);

create policy "Admins can view all appointments"
  on public.appointments for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Admins can manage all appointments"
  on public.appointments for all
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Contact messages: anyone can insert, admins can read
create policy "Anyone can submit contact message"
  on public.contact_messages for insert
  with check (true);

create policy "Admins can view contact messages"
  on public.contact_messages for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- ============================================
-- Sample Data
-- ============================================

-- Services
insert into public.services (name, description, duration_minutes, price, category, image_url) values
  ('Classic Manicure', 'Nail shaping, cuticle care, hand massage, and polish application.', 30, 35.00, 'manicure', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800'),
  ('Luxury Manicure', 'Classic manicure plus exfoliating scrub, paraffin wax treatment, and extended massage.', 60, 55.00, 'manicure', 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800'),
  ('Classic Pedicure', 'Foot soak, nail shaping, cuticle care, callus treatment, and polish.', 45, 45.00, 'pedicure', 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800'),
  ('Spa Pedicure', 'Luxury pedicure with aromatherapy soak, sugar scrub, mud mask, and hot stone massage.', 75, 75.00, 'pedicure', 'https://images.unsplash.com/photo-1582904949175-5e0f9f1f3f1f?w=800'),
  ('Gel Manicure', 'Long-lasting gel polish application with UV cure. Chip-free for up to 3 weeks.', 45, 50.00, 'gel', 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=800'),
  ('Gel Pedicure', 'Gel polish pedicure with extended wear. Includes full pedicure service.', 60, 65.00, 'gel', 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800'),
  ('Acrylic Full Set', 'Full set of acrylic nail extensions with your choice of shape and length.', 90, 80.00, 'acrylic', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800'),
  ('Acrylic Fill', 'Maintenance fill for existing acrylic nails. Includes reshaping and polish.', 60, 50.00, 'acrylic', 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800'),
  ('Nail Art (per nail)', 'Custom hand-painted nail art designs. Price per nail.', 15, 10.00, 'nail_art', 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800'),
  ('Full Nail Art Set', 'Complete custom nail art on all 10 nails. Includes gel base.', 120, 120.00, 'nail_art', 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=800'),
  ('Mani-Pedi Combo', 'Classic manicure and pedicure combo at a special price.', 75, 70.00, 'combo', 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=800'),
  ('Gel Mani-Pedi Combo', 'Gel manicure and gel pedicure combo. The ultimate nail treatment.', 105, 105.00, 'combo', 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800');

-- Technicians
insert into public.technicians (name, bio, specialty, image_url) values
  ('Sarah Chen', 'Master nail technician with 10+ years of experience in nail artistry. Certified in gel and acrylic applications.', 'Nail Art & Gel Extensions', 'https://images.unsplash.com/photo-1594744803329-e58b31239f85?w=400'),
  ('Maria Rodriguez', 'Specializes in luxury spa treatments and classic nail care. Known for her relaxing hand and foot massages.', 'Spa Treatments & Classic Care', 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=400'),
  ('Jessica Kim', 'Creative nail artist passionate about trendy designs and custom nail art. Instagram-famous for her intricate work.', 'Custom Nail Art & Designs', 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400'),
  ('Emily Thompson', 'Expert in acrylic and gel extensions with a focus on natural-looking enhancements. Gentle and precise technique.', 'Acrylic & Gel Extensions', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400');
