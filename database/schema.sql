-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- USERS TABLE
create table public.users (
    id uuid references auth.users not null primary key,
    name text not null,
    email text unique not null,
    role text not null check (role in ('admin', 'sales', 'driver')),
    region text,
    phone text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- SHOPS TABLE
create table public.shops (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    region text not null,
    lat double precision not null,
    lng double precision not null,
    landmark text,
    category text,
    priority text check (priority in ('High', 'Medium', 'Low')),
    assigned_rep_id uuid references public.users(id),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- SHOP VISITS TABLE
create table public.shop_visits (
    id uuid default uuid_generate_v4() primary key,
    shop_id uuid references public.shops(id) not null,
    rep_id uuid references public.users(id) not null,
    checked_in_at timestamp with time zone default timezone('utc'::text, now()) not null,
    gps_lat double precision,
    gps_lng double precision,
    notes text
);

-- SHELF SCANS TABLE
create table public.shelf_scans (
    id uuid default uuid_generate_v4() primary key,
    shop_id uuid references public.shops(id) not null,
    rep_id uuid references public.users(id) not null,
    visit_id uuid references public.shop_visits(id),
    image_url text not null,
    result_json jsonb not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ROUTES TABLE
create table public.routes (
    id uuid default uuid_generate_v4() primary key,
    rep_id uuid references public.users(id) not null,
    date date not null default current_date,
    shop_order jsonb not null, -- Array of shop IDs in order
    status text default 'Pending' check (status in ('Pending', 'In Progress', 'Completed')),
    started_at timestamp with time zone,
    completed_at timestamp with time zone
);

-- SKU CATALOG TABLE
create table public.sku_catalog (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    category text,
    expected_price decimal(10,2),
    brand text
);

-- DELIVERIES TABLE
create table public.deliveries (
    id uuid default uuid_generate_v4() primary key,
    driver_id uuid references public.users(id) not null,
    date date not null default current_date,
    status text default 'Pending' check (status in ('Pending', 'In Progress', 'Completed'))
);

-- DELIVERY STOPS TABLE
create table public.delivery_stops (
    id uuid default uuid_generate_v4() primary key,
    delivery_id uuid references public.deliveries(id) not null,
    shop_id uuid references public.shops(id) not null,
    items jsonb not null, -- Array of {sku_id, quantity}
    status text default 'Pending' check (status in ('Pending', 'En Route', 'Delivered')),
    pod_photo_url text,
    completed_at timestamp with time zone,
    actual_quantities jsonb -- Array of {sku_id, quantity}
);

-- NOTIFICATIONS TABLE
create table public.notifications (
    id uuid default uuid_generate_v4() primary key,
    user_id uuid references public.users(id) not null,
    message text not null,
    type text,
    read boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS POLICIES (Simplified for MVP)
alter table public.users enable row level security;
alter table public.shops enable row level security;
alter table public.shop_visits enable row level security;
alter table public.shelf_scans enable row level security;
alter table public.routes enable row level security;
alter table public.sku_catalog enable row level security;
alter table public.deliveries enable row level security;
alter table public.delivery_stops enable row level security;
alter table public.notifications enable row level security;

-- Admin can see everything
create policy "Admins can do everything" on public.users for all using (auth.jwt() ->> 'role' = 'admin');
-- Sales reps can see their own data and assigned shops
-- Drivers can see their own deliveries
-- For MVP, we will allow authenticated users to read and insert if they are logged in.
create policy "Authenticated users can read" on public.shops for select using (auth.role() = 'authenticated');
create policy "Authenticated users can read catalog" on public.sku_catalog for select using (auth.role() = 'authenticated');
