# Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Supabase**
   - Create account at [supabase.com](https://supabase.com)
   - Create a new project
   - **Option A: Using Supabase CLI (Recommended)**
     - Install Supabase CLI (see SUPABASE_CLI_SETUP.md)
     - Link project: `supabase link --project-ref <your-project-ref>`
     - Push migrations: `supabase db push`
   - **Option B: Manual SQL (Alternative)**
     - Go to SQL Editor in Supabase dashboard
     - Run migrations in order:
       - Copy contents of `supabase/migrations/001_initial_schema.sql` and execute
       - Copy contents of `supabase/migrations/002_rls_policies.sql` and execute

3. **Configure Environment Variables**
   - Create `.env.local` file in root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```
   - Find these values in Supabase Dashboard → Settings → API

4. **Create Your First Super Admin**
   - Register a new account through the UI at `/register`
   - Go to Supabase Dashboard → Authentication → Users
   - Copy your user ID
   - Go to SQL Editor and run:
   ```sql
   UPDATE profiles SET role = 'SUPER_ADMIN' WHERE id = 'your-user-id-here';
   ```

5. **Run Development Server**
   ```bash
   npm run dev
   ```

6. **Access the Application**
   - Open [http://localhost:3000](http://localhost:3000)
   - Login with your Super Admin account

## Creating Event Spaces

After creating an event as a Coordinator:

1. Go to your event detail page
2. You'll need to manually create event spaces via SQL or add a UI for this later
3. Example SQL to create spaces:
   ```sql
   INSERT INTO event_spaces (event_id, name, type, position_index, capacity, status)
   VALUES 
     ('your-event-id', 'Booth A1', 'Standard', 1, 1, 'AVAILABLE'),
     ('your-event-id', 'Booth A2', 'Premium', 2, 1, 'AVAILABLE');
   ```

## Testing the Flow

1. **As Super Admin:**
   - Promote a user to COORDINATOR role
   - Promote another user to EXHIBITOR role

2. **As Coordinator:**
   - Create an event
   - Set status to "OPEN_FOR_APPLICATIONS"
   - Create event spaces (via SQL for now)

3. **As Exhibitor:**
   - Create exhibitor profile at `/dashboard/profile`
   - Apply to the event
   - Wait for approval

4. **As Coordinator:**
   - Review and approve the application
   - Assign a space

5. **As Exhibitor:**
   - Configure booth at `/dashboard/booth/[eventId]`
   - Add products and resources

6. **As Coordinator:**
   - Set event status to "LIVE"

7. **As Visitor:**
   - Enter the event lobby
   - Browse booths
   - View products and videos

## Storage Setup (Optional)

For file uploads, create storage buckets in Supabase:

1. Go to Storage in Supabase Dashboard
2. Create buckets:
   - `event-banners` (public)
   - `company-logos` (public)
   - `booth-images` (public)
   - `product-images` (public)
   - `brochures` (public)

3. Set policies to allow public read access

## Troubleshooting

### Authentication Issues
- Make sure RLS policies are applied correctly
- Check that the trigger `on_auth_user_created` is created

### Permission Errors
- Verify user role in `profiles` table
- Check RLS policies match your requirements

### Missing Data
- Ensure migrations ran successfully
- Check Supabase logs for errors

## Next Steps

- Implement event space management UI
- Add file upload functionality
- Implement Phase 2 features (chat)
- Add analytics dashboards

