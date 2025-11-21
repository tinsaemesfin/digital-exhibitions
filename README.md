# Digital Exhibitions Platform

A virtual exhibition platform built with Next.js and Supabase, allowing users to experience technology exhibitions online similar to attending events like GITEX in person.

## Features

### Phase 1 (MVP) - Implemented
- ✅ User authentication and role management (Visitor, Exhibitor, Coordinator, Super Admin)
- ✅ Public landing page and event discovery
- ✅ Event creation and management by Exhibition Coordinators
- ✅ Exhibitor applications and approval workflow
- ✅ Booth configuration with video and product listings
- ✅ Visitor event entry and booth viewing
- ✅ Role-based dashboards

### Phase 2 (Planned)
- Group chat per booth with Supabase Realtime
- Private chat between visitor and exhibitor
- Basic moderation tools

### Phase 3 (Planned)
- Live video embed support with "Live" indicators
- Event and exhibitor analytics dashboard
- Favorites and engagement metrics

### Phase 4 (Planned)
- Notification center and email integration
- Presence indicators using Realtime
- Enhanced filters and search improvements

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage, Realtime)
- **Database**: PostgreSQL with Row Level Security (RLS)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account and project

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd digital-exhibitions
```

2. Install dependencies:
```bash
npm install
```

3. Set up Supabase:
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to SQL Editor and run the migrations in order:
     - `supabase/migrations/001_initial_schema.sql`
     - `supabase/migrations/002_rls_policies.sql`

4. Configure environment variables:
   - Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```
   - You can find these values in your Supabase project settings under API

5. Set up Supabase Storage buckets (optional for Phase 1):
   - Go to Storage in your Supabase dashboard
   - Create buckets: `event-banners`, `company-logos`, `booth-images`, `product-images`, `brochures`
   - Set appropriate policies for public/private access

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## Database Schema

The platform uses the following main tables:

- **profiles**: User profiles with roles
- **exhibitor_profiles**: Company information for exhibitors
- **events**: Exhibition events
- **event_spaces**: Booth spaces within events
- **exhibitor_applications**: Applications from exhibitors
- **booth_content**: Booth configurations per event
- **products**: Products/services in booths
- **event_attendance**: Visitor attendance tracking
- **chat_channels** & **chat_messages**: Chat functionality (Phase 2)
- **notifications**: In-app notifications

## User Roles

### Visitor
- Browse and enter events
- View exhibitor booths
- Watch videos and browse products
- Download resources

### Exhibitor
- Create company profile
- Apply to events
- Configure booth content
- Manage products and resources

### Exhibition Coordinator (EC)
- Create and manage events
- Define event spaces/booths
- Review and approve exhibitor applications
- View event analytics

### Super Admin
- Manage all users and roles
- Oversee all events
- Access global settings

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── admin/             # Super Admin pages
│   ├── dashboard/        # Role-based dashboards
│   ├── events/           # Event pages
│   ├── login/            # Authentication pages
│   └── register/
├── components/            # React components
├── lib/
│   └── supabase/         # Supabase client utilities
├── supabase/
│   └── migrations/       # Database migrations
└── public/               # Static assets
```

## Development

### Running Migrations

To apply database migrations manually:
1. Go to your Supabase project SQL Editor
2. Copy and paste the contents of each migration file
3. Run them in order (001, then 002)

### Creating a Super Admin

After setting up the database, you can create a Super Admin user:

1. Register a new account through the UI
2. Go to Supabase Dashboard > Authentication > Users
3. Find your user ID
4. Run this SQL in the SQL Editor:
```sql
UPDATE profiles SET role = 'SUPER_ADMIN' WHERE id = 'your-user-id';
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js. Make sure to:
- Set environment variables
- Run database migrations on Supabase
- Configure Supabase Storage buckets if using file uploads

## Security

- All data access is protected by Row Level Security (RLS) policies
- Authentication is handled by Supabase Auth
- Sensitive operations require proper role permissions
- Input validation on both client and server side

## Contributing

This is a private project. For questions or issues, please contact the project maintainer.

## License

Private - All rights reserved
