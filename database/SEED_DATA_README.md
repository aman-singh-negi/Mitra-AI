# Database Seed Data

This directory contains seed data for populating the MITRA database with sample data for demonstration and testing purposes.

## Files

- `migrations/001_initial_migration.sql` - Initial database schema with tables, indexes, RLS policies, and triggers
- `migrations/002_seed_data.sql` - Sample data for all database tables

## How to Use Seed Data

### Option 1: Using Supabase SQL Editor (Recommended)

1. **Get your User UUID**
   ```sql
   SELECT id, email FROM auth.users;
   ```
   Copy the UUID of the user you want to seed data for.

2. **Replace User ID in Seed File**
   Open `migrations/002_seed_data.sql` and replace all occurrences of `'YOUR_USER_ID_HERE'` with your actual user UUID.

3. **Execute with Service Role (Bypass RLS)**
   - Go to your Supabase project dashboard
   - Navigate to SQL Editor
   - Open a new query
   - Paste the contents of `002_seed_data.sql` (after replacing the user ID)
   - Click "Run" while authenticated with service role key

   OR

   **Temporarily Disable RLS** (if you don't have service role access):
   ```sql
   -- Disable RLS for all tables
   ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.user_preferences DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.tasks DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.projects DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.goals DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.goal_milestones DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.habits DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.habit_completions DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.notes DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.calendar_events DISABLE ROW LEVEL SECURITY;
   ALTER TABLE public.activity_logs DISABLE ROW LEVEL SECURITY;

   -- Run the seed data script here...

   -- Re-enable RLS
   ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.goals ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.goal_milestones ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.habit_completions ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.calendar_events ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
   ```

### Option 2: Using psql Command Line

```bash
# Set your user ID as an environment variable
export USER_ID="your-actual-uuid-here"

# Replace the placeholder in the file
sed "s/YOUR_USER_ID_HERE/$USER_ID/g" migrations/002_seed_data.sql > seed_data_temp.sql

# Execute with psql (using DATABASE_URL from .env.local)
psql $DATABASE_URL -f seed_data_temp.sql

# Clean up
rm seed_data_temp.sql
```

## Sample Data Overview

The seed data includes:

### User Preferences
- Configured timezone, working hours, notifications
- AI preferences with default model settings
- Productivity preferences with focus mode settings

### Projects (5 projects)
- Website Redesign (Active, High priority)
- Mobile App Development (Active, Urgent priority)
- Marketing Campaign Q1 (Completed)
- Internal Documentation (Active, Low priority)
- API Integration (Active, High priority)

### Goals (5 goals)
- Learn TypeScript (45% progress)
- Read 24 Books This Year (25% progress)
- Launch SaaS Product (30% progress)
- Improve Fitness (60% progress)
- Save $10,000 (40% progress)

### Goal Milestones (9 milestones)
- Various milestones for TypeScript, SaaS, and Fitness goals
- Mix of completed, in-progress, and pending statuses

### Habits (8 habits)
- Morning Meditation (Daily)
- Read Books (Daily)
- Exercise (Weekly, 4x)
- Drink Water (Daily, 8x)
- Journaling (Daily)
- Code Review (Weekly, 2x)
- Learn New Skill (Daily)
- No Social Media (Daily)

### Habit Completions
- 30 days of completion history for daily habits (80% completion rate)
- 12 weeks of completion history for weekly habits (70% completion rate)

### Notes (8 notes)
- Project Ideas
- Meeting Notes
- Book Recommendations
- TypeScript Tips
- Productivity Hacks
- API Documentation
- Weekly Goals
- Design System

### Calendar Events (10 events)
- Team Standup
- Project Review
- Client Call
- Training Session
- 1:1 with Manager
- Sprint Planning
- Code Review Session
- Design Review
- Performance Review
- Team Building

### Tasks (20 tasks)
- 5 tasks for Website Redesign project
- 5 tasks for Mobile App Development project
- 5 tasks linked to goals
- 5 standalone tasks
- Mix of completed, in-progress, and todo statuses

### Activity Logs (10 entries)
- Records of various user actions (task creation, completion, goal creation, etc.)

## Clearing Seed Data

To remove all seed data for a user:

```sql
-- Replace with your user ID
DELETE FROM public.activity_logs WHERE user_id = 'YOUR_USER_ID';
DELETE FROM public.habit_completions WHERE habit_id IN (SELECT id FROM public.habits WHERE user_id = 'YOUR_USER_ID');
DELETE FROM public.goal_milestones WHERE goal_id IN (SELECT id FROM public.goals WHERE user_id = 'YOUR_USER_ID');
DELETE FROM public.tasks WHERE user_id = 'YOUR_USER_ID';
DELETE FROM public.habits WHERE user_id = 'YOUR_USER_ID';
DELETE FROM public.goals WHERE user_id = 'YOUR_USER_ID';
DELETE FROM public.projects WHERE user_id = 'YOUR_USER_ID';
DELETE FROM public.notes WHERE user_id = 'YOUR_USER_ID';
DELETE FROM public.calendar_events WHERE user_id = 'YOUR_USER_ID';
DELETE FROM public.user_preferences WHERE user_id = 'YOUR_USER_ID';
-- Note: Don't delete profile as it's linked to auth.users
```

## Important Notes

- Always backup your database before running seed data scripts
- The seed data is designed for demonstration and testing purposes
- Replace `YOUR_USER_ID_HERE` with an actual user UUID from your auth.users table
- Due to Row Level Security (RLS), you may need to temporarily disable RLS or use service role to insert data
- Seed data includes realistic examples with proper relationships between tables
- Dates are relative to NOW() so data will always appear current
