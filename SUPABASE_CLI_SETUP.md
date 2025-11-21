# Supabase CLI Setup Guide

This guide will help you set up and use Supabase CLI for local development and database migrations.

## Prerequisites

- Node.js 18+ installed
- A Supabase account and project (create at [supabase.com](https://supabase.com))

## Installation

### Option 1: Install Supabase CLI globally (Recommended)

**Windows (using Scoop):**
```bash
scoop bucket add supabase https://github.com/supabase/supabase
scoop install supabase
```

**Windows (using Chocolatey):**
```bash
choco install supabase
```

**macOS (using Homebrew):**
```bash
brew install supabase/tap/supabase
```

**Linux:**
```bash
npm install -g supabase
```

### Option 2: Use via npx (No installation needed)

You can use Supabase CLI via npx without installing globally:
```bash
npx supabase <command>
```

Or use the npm scripts defined in `package.json`:
```bash
npm run supabase -- <command>
```

## Initial Setup

### 1. Link Your Supabase Project

Link your local project to your remote Supabase project:

```bash
# If installed globally
supabase link --project-ref your-project-ref

# Or via npx
npx supabase link --project-ref your-project-ref
```

You can find your project ref in your Supabase dashboard URL:
- Dashboard URL: `https://supabase.com/dashboard/project/abcdefghijklmnop`
- Project ref: `abcdefghijklmnop`

You'll be prompted to enter:
- Database password (set when creating the project)
- Access token (optional, can be generated in Supabase dashboard)

### 2. Push Migrations to Remote Database

After linking, push your migrations to the remote database:

```bash
# If installed globally
supabase db push

# Or via npm script
npm run supabase:migrate
```

This will run all migrations in `supabase/migrations/` in order:
- `001_initial_schema.sql`
- `002_rls_policies.sql`

### 3. Verify Migrations

Check that migrations were applied successfully:

```bash
supabase db remote list
```

## Local Development (Optional)

### Start Local Supabase Instance

For local development with a full Supabase stack:

```bash
# Start local Supabase
supabase start

# Or via npm script
npm run supabase:start
```

This will:
- Start a local PostgreSQL database
- Start Supabase Studio (admin UI) at http://localhost:54323
- Start local Auth, Storage, and Realtime services

### Check Local Status

```bash
supabase status
```

### Stop Local Supabase

```bash
supabase stop
```

## Common Workflows

### Creating New Migrations

When you need to make database changes:

```bash
# Create a new migration file
supabase migration new migration_name

# Or via npm script
npm run supabase:migrate:new migration_name
```

This creates a new file in `supabase/migrations/` with a timestamp.

### Applying Migrations

**To remote database:**
```bash
supabase db push
```

**To local database:**
```bash
supabase db reset  # Resets and applies all migrations
```

### Generate Database Types

After schema changes, regenerate TypeScript types:

```bash
supabase gen types typescript --linked > lib/supabase/database.types.ts
```

### Create Database Diff

Generate a migration from schema changes:

```bash
# Compare local and remote schemas
supabase db diff

# Create a migration from differences
supabase db diff -f migration_name
```

## Environment Variables

Make sure your `.env.local` file has:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

For local development (if using `supabase start`):
```env
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-local-anon-key
```

Get local keys from:
```bash
supabase status
```

## Troubleshooting

### Migration Errors

If migrations fail:
1. Check the error message in the terminal
2. Verify SQL syntax in migration files
3. Check if tables/columns already exist
4. Review Supabase dashboard logs

### Link Issues

If linking fails:
- Verify project ref is correct
- Check database password
- Ensure you have project access
- Try generating a new access token

### Reset Everything

To start fresh:
```bash
# Reset local database
supabase db reset

# Or reset remote (WARNING: deletes all data)
# Use Supabase dashboard → Database → Reset
```

## Useful Commands

```bash
# View all available commands
supabase --help

# Check CLI version
supabase --version

# View project status
supabase status

# View database migrations
supabase migration list

# Generate TypeScript types
supabase gen types typescript --linked > lib/supabase/database.types.ts

# View database functions
supabase functions list

# View storage buckets
supabase storage list
```

## Next Steps

1. Link your project: `supabase link --project-ref <your-ref>`
2. Push migrations: `supabase db push`
3. Create your first Super Admin (see SETUP.md)
4. Start developing!

For more information, visit: https://supabase.com/docs/guides/cli

