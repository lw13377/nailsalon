# Luxe Nails Studio

A modern, full-stack nail salon website built with Next.js 14, Tailwind CSS, and Supabase.

## Features

- Beautiful, responsive design with animations
- User authentication (signup/login/logout)
- Interactive booking system with calendar
- Service catalog with filtering
- Admin dashboard for appointment management
- Double-booking prevention
- Contact form
- SEO optimized

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Backend/DB**: Supabase (PostgreSQL, Auth, RLS)
- **Date Handling**: date-fns
- **Deployment**: Vercel

## Prerequisites

- Node.js 18+
- npm or yarn
- A [Supabase](https://supabase.com) account (free tier works)

## Setup

### 1. Clone and install dependencies

```bash
cd nail-salon
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Note your **Project URL** and **Anon Key** from Settings > API.

### 3. Set up the database

1. In your Supabase dashboard, go to **SQL Editor**.
2. Copy the entire contents of `supabase/schema.sql` and run it.
3. This creates all tables, RLS policies, triggers, and sample data.

### 4. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Configure Supabase Auth

In your Supabase dashboard:

1. Go to **Authentication > URL Configuration**.
2. Set **Site URL** to `http://localhost:3000`.
3. Add `http://localhost:3000/auth/callback` to **Redirect URLs**.

### 6. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Making yourself an admin

After signing up, run this in the Supabase SQL Editor:

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'your-email@example.com'
);
```

Then visit `/admin` to access the admin dashboard.

## Deploy to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/nail-salon.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and import your GitHub repository.
2. Add environment variables in Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy.

### 3. Update Supabase Auth URLs

In your Supabase dashboard, update:

- **Site URL**: `https://your-app.vercel.app`
- **Redirect URLs**: Add `https://your-app.vercel.app/auth/callback`

## Database Schema

| Table | Description |
|-------|-------------|
| `profiles` | User profiles (auto-created on signup via trigger) |
| `services` | Nail services with pricing and categories |
| `technicians` | Nail technicians/artists |
| `appointments` | Bookings with date, time, status |
| `contact_messages` | Contact form submissions |

### Key Features

- **Double-booking prevention**: A database trigger prevents overlapping appointments for the same technician.
- **Row Level Security**: Users can only see their own appointments; admins see everything.
- **Auto profile creation**: A trigger creates a profile row when a user signs up.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Navbar/Footer
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles + Tailwind
│   ├── services/page.tsx   # Services listing
│   ├── booking/page.tsx    # Booking wizard
│   ├── about/page.tsx      # About page
│   ├── contact/page.tsx    # Contact form
│   ├── auth/
│   │   ├── login/page.tsx  # Login page
│   │   ├── signup/page.tsx # Signup page
│   │   └── callback/route.ts # Auth callback
│   └── admin/page.tsx      # Admin dashboard
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Site footer
│   ├── Hero.tsx            # Hero section
│   ├── ServicesPreview.tsx  # Service cards
│   ├── Gallery.tsx         # Image gallery
│   ├── Testimonials.tsx    # Testimonials
│   ├── CTASection.tsx      # Call to action
│   ├── BookingCalendar.tsx # Date picker
│   └── ScrollReveal.tsx    # Scroll animation wrapper
├── lib/
│   ├── supabase/
│   │   ├── client.ts       # Browser Supabase client
│   │   ├── server.ts       # Server Supabase client
│   │   └── middleware.ts   # Auth middleware
│   └── types.ts            # TypeScript types
└── middleware.ts           # Next.js middleware
```
