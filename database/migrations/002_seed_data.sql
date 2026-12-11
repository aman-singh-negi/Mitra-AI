-- MITRA Database Seed Data
-- This script inserts sample data for demonstration purposes
-- IMPORTANT: Replace YOUR_USER_ID with an actual user UUID from auth.users
-- Execute in Supabase SQL Editor with RLS temporarily disabled or as service role

-- ============================================
-- IMPORTANT: BEFORE RUNNING THIS SCRIPT
-- ============================================
-- 1. Get your user UUID by running: SELECT id, email FROM auth.users;
-- 2. Replace ALL occurrences of 'YOUR_USER_ID_HERE' with your actual UUID
-- 3. To bypass RLS, either:
--    - Run as service role (with service_role_key)
--    - Or temporarily disable RLS: ALTER TABLE tablename DISABLE ROW LEVEL SECURITY;
--    - Re-enable after seeding: ALTER TABLE tablename ENABLE ROW LEVEL SECURITY;

-- Set your user ID here (replace with actual UUID)
DO $$
DECLARE
  v_user_id UUID := 'YOUR_USER_ID_HERE'; -- REPLACE THIS WITH YOUR ACTUAL USER UUID
BEGIN
  -- ============================================
  -- USER PREFERENCES
  -- ============================================
  INSERT INTO public.user_preferences (
    user_id, name, timezone, preferred_working_hours,
    notification_preferences, ai_preferences, theme,
    default_task_settings, productivity_preferences
  ) VALUES (
    v_user_id,
    'Demo User',
    'America/New_York',
    '{"start": "09:00", "end": "17:00", "breaks": [{"start": "12:00", "duration": 60}]}'::jsonb,
    '{"email": true, push": true, daily_summary": true, weekly_report": true}'::jsonb,
    '{"default_model": "gemini-2.0-flash", "temperature": 0.7, "max_tokens": 1000}'::jsonb,
    'light',
    '{"default_priority": "MEDIUM", "auto_estimate": true, "default_reminder": 24}'::jsonb,
    '{"focus_mode": true, "pomodoro_default": 25, "break_duration": 5}'::jsonb
  ) ON CONFLICT (user_id) DO UPDATE SET
    name = EXCLUDED.name,
    timezone = EXCLUDED.timezone,
    preferred_working_hours = EXCLUDED.preferred_working_hours,
    notification_preferences = EXCLUDED.notification_preferences,
    ai_preferences = EXCLUDED.ai_preferences,
    theme = EXCLUDED.theme,
    default_task_settings = EXCLUDED.default_task_settings,
    productivity_preferences = EXCLUDED.productivity_preferences;

  -- ============================================
  -- PROJECTS
  -- ============================================
  INSERT INTO public.projects (user_id, name, description, status, priority, start_date, deadline) VALUES
    (v_user_id, 'Website Redesign', 'Complete overhaul of company website with modern design and improved UX', 'ACTIVE', 'HIGH', NOW() - INTERVAL '30 days', NOW() + INTERVAL '60 days'),
    (v_user_id, 'Mobile App Development', 'Build cross-platform mobile application for iOS and Android', 'ACTIVE', 'URGENT', NOW() - INTERVAL '15 days', NOW() + INTERVAL '90 days'),
    (v_user_id, 'Marketing Campaign Q1', 'Q1 marketing strategy and execution plan', 'COMPLETED', 'MEDIUM', NOW() - INTERVAL '90 days', NOW() - INTERVAL '30 days'),
    (v_user_id, 'Internal Documentation', 'Create comprehensive internal documentation and knowledge base', 'ACTIVE', 'LOW', NOW() - INTERVAL '10 days', NOW() + INTERVAL '45 days'),
    (v_user_id, 'API Integration', 'Integrate third-party APIs for payment processing and analytics', 'ACTIVE', 'HIGH', NOW() - INTERVAL '20 days', NOW() + INTERVAL '30 days');

  -- ============================================
  -- GOALS
  -- ============================================
  INSERT INTO public.goals (user_id, name, description, category, priority, target_date, status, progress) VALUES
    (v_user_id, 'Learn TypeScript', 'Master TypeScript and apply it to all projects', 'Learning', 'HIGH', NOW() + INTERVAL '90 days', 'ACTIVE', 45),
    (v_user_id, 'Read 24 Books This Year', 'Read 2 books per month to improve knowledge', 'Personal', 'MEDIUM', NOW() + INTERVAL '300 days', 'ACTIVE', 25),
    (v_user_id, 'Launch SaaS Product', 'Build and launch a successful SaaS product', 'Career', 'URGENT', NOW() + INTERVAL '180 days', 'ACTIVE', 30),
    (v_user_id, 'Improve Fitness', 'Exercise 4 times per week and maintain healthy diet', 'Health', 'HIGH', NOW() + INTERVAL '365 days', 'ACTIVE', 60),
    (v_user_id, 'Save $10,000', 'Save money for emergency fund and investments', 'Finance', 'MEDIUM', NOW() + INTERVAL '365 days', 'ACTIVE', 40);

  -- ============================================
  -- GOAL MILESTONES
  -- ============================================
  INSERT INTO public.goal_milestones (goal_id, name, description, target_date, status)
  SELECT
    g.id,
    m.name,
    m.description,
    m.target_date,
    m.status
  FROM (
    VALUES
      -- TypeScript milestones
      ((SELECT id FROM public.goals WHERE name = 'Learn TypeScript' AND user_id = v_user_id LIMIT 1), 'Complete Basics', 'Finish TypeScript fundamentals course', NOW() + INTERVAL '30 days', 'COMPLETED'),
      ((SELECT id FROM public.goals WHERE name = 'Learn TypeScript' AND user_id = v_user_id LIMIT 1), 'Build Small Project', 'Create a TypeScript project from scratch', NOW() + INTERVAL '60 days', 'IN_PROGRESS'),
      ((SELECT id FROM public.goals WHERE name = 'Learn TypeScript' AND user_id = v_user_id LIMIT 1), 'Advanced Concepts', 'Master advanced TypeScript patterns', NOW() + INTERVAL '90 days', 'PENDING'),
      -- Launch SaaS milestones
      ((SELECT id FROM public.goals WHERE name = 'Launch SaaS Product' AND user_id = v_user_id LIMIT 1), 'Market Research', 'Complete market and competitor research', NOW() + INTERVAL '30 days', 'COMPLETED'),
      ((SELECT id FROM public.goals WHERE name = 'Launch SaaS Product' AND user_id = v_user_id LIMIT 1), 'MVP Development', 'Build minimum viable product', NOW() + INTERVAL '90 days', 'IN_PROGRESS'),
      ((SELECT id FROM public.goals WHERE name = 'Launch SaaS Product' AND user_id = v_user_id LIMIT 1), 'Beta Testing', 'Launch beta and gather feedback', NOW() + INTERVAL '150 days', 'PENDING'),
      ((SELECT id FROM public.goals WHERE name = 'Launch SaaS Product' AND user_id = v_user_id LIMIT 1), 'Public Launch', 'Official product launch', NOW() + INTERVAL '180 days', 'PENDING'),
      -- Fitness milestones
      ((SELECT id FROM public.goals WHERE name = 'Improve Fitness' AND user_id = v_user_id LIMIT 1), 'First Month Streak', 'Complete 30 days of consistent exercise', NOW() + INTERVAL '30 days', 'COMPLETED'),
      ((SELECT id FROM public.goals WHERE name = 'Improve Fitness' AND user_id = v_user_id LIMIT 1), 'Run 5K', 'Run 5 kilometers without stopping', NOW() + INTERVAL '90 days', 'IN_PROGRESS'),
      ((SELECT id FROM public.goals WHERE name = 'Improve Fitness' AND user_id = v_user_id LIMIT 1), 'Target Weight', 'Reach target weight goal', NOW() + INTERVAL '180 days', 'PENDING')
  ) AS m(goal_id, name, description, target_date, status)
  JOIN public.goals g ON g.id = m.goal_id
  WHERE g.user_id = v_user_id;

  -- ============================================
  -- HABITS
  -- ============================================
  INSERT INTO public.habits (user_id, name, description, frequency, target, reminder, start_date, status) VALUES
    (v_user_id, 'Morning Meditation', '10 minutes of meditation every morning', 'DAILY', 1, '7:00 AM', NOW() - INTERVAL '30 days', 'ACTIVE'),
    (v_user_id, 'Read Books', 'Read at least 30 minutes daily', 'DAILY', 1, '9:00 PM', NOW() - INTERVAL '60 days', 'ACTIVE'),
    (v_user_id, 'Exercise', 'Workout at least 4 times per week', 'WEEKLY', 4, 'Anytime', NOW() - INTERVAL '45 days', 'ACTIVE'),
    (v_user_id, 'Drink Water', 'Drink 8 glasses of water daily', 'DAILY', 8, 'Throughout day', NOW() - INTERVAL '90 days', 'ACTIVE'),
    (v_user_id, 'Journaling', 'Write daily reflections before bed', 'DAILY', 1, '10:00 PM', NOW() - INTERVAL '20 days', 'ACTIVE'),
    (v_user_id, 'Code Review', 'Review at least 2 pull requests weekly', 'WEEKLY', 2, 'Work hours', NOW() - INTERVAL '15 days', 'ACTIVE'),
    (v_user_id, 'Learn New Skill', 'Dedicate 1 hour to learning new skills', 'DAILY', 1, '8:00 PM', NOW() - INTERVAL '10 days', 'ACTIVE'),
    (v_user_id, 'No Social Media', 'Avoid social media during work hours', 'DAILY', 1, '9 AM - 5 PM', NOW() - INTERVAL '7 days', 'ACTIVE');

  -- ============================================
  -- HABIT COMPLETIONS (Last 30 days)
  -- ============================================
  INSERT INTO public.habit_completions (habit_id, completed_at)
  SELECT h.id, (NOW() - (n || ' days')::interval)::date
  FROM public.habits h
  CROSS JOIN generate_series(0, 29) AS n
  WHERE h.user_id = v_user_id
  AND h.frequency = 'DAILY'
  AND RANDOM() > 0.2; -- 80% completion rate for daily habits

  INSERT INTO public.habit_completions (habit_id, completed_at)
  SELECT h.id, (NOW() - (n || ' days')::interval)::date
  FROM public.habits h
  CROSS JOIN generate_series(0, 11) AS n
  WHERE h.user_id = v_user_id
  AND h.frequency = 'WEEKLY'
  AND RANDOM() > 0.3; -- 70% completion rate for weekly habits

  -- ============================================
  -- NOTES
  -- ============================================
  INSERT INTO public.notes (user_id, title, content, tags, category) VALUES
    (v_user_id, 'Project Ideas', 'List of potential project ideas to explore:\n1. AI-powered task manager\n2. Personal finance tracker\n3. Habit tracking app\n4. Learning platform\n5. Code review tool', ARRAY['ideas', 'projects'], 'Work'),
    (v_user_id, 'Meeting Notes - Team Sync', 'Discussed quarterly goals and priorities:\n- Focus on mobile app development\n- Improve documentation\n- Hire 2 more developers\n- Launch marketing campaign', ARRAY['meetings', 'team'], 'Work'),
    (v_user_id, 'Book Recommendations', 'Books to read:\n- Atomic Habits by James Clear\n- Deep Work by Cal Newport\n- The Pragmatic Programmer\n- Clean Code\n- Design Patterns', ARRAY['books', 'learning'], 'Personal'),
    (v_user_id, 'TypeScript Tips', 'Useful TypeScript patterns:\n- Use discriminated unions for type safety\n- Leverage utility types (Pick, Omit, Partial)\n- Use generic types for reusable components\n- Enable strict mode for better type checking', ARRAY['typescript', 'programming'], 'Learning'),
    (v_user_id, 'Productivity Hacks', 'Techniques to improve productivity:\n- Pomodoro technique (25 min work, 5 min break)\n- Time blocking for deep work\n- Eat the frog (do hardest task first)\n- 2-minute rule for quick tasks\n- Batch similar tasks together', ARRAY['productivity', 'tips'], 'Personal'),
    (v_user_id, 'API Documentation', 'API endpoints and their purposes:\n- GET /api/tasks - List all tasks\n- POST /api/tasks - Create new task\n- PUT /api/tasks/:id - Update task\n- DELETE /api/tasks/:id - Delete task\n- GET /api/ai/chat - AI chat endpoint', ARRAY['api', 'documentation'], 'Work'),
    (v_user_id, 'Weekly Goals', 'Goals for this week:\n1. Complete project documentation\n2. Review and merge 5 PRs\n3. Attend 2 team meetings\n4. Complete 2 online courses\n5. Exercise 4 times', ARRAY['goals', 'weekly'], 'Personal'),
    (v_user_id, 'Design System', 'Design system components:\n- Colors: Primary blue (#0071e3), Secondary gray (#f5f5f7)\n- Typography: Inter font family\n- Spacing: 4px base unit\n- Border radius: 8px for cards, 4px for buttons\n- Shadows: Subtle for depth', ARRAY['design', 'ui'], 'Work');

  -- ============================================
  -- CALENDAR EVENTS
  -- ============================================
  INSERT INTO public.calendar_events (user_id, title, description, start_time, end_time) VALUES
    (v_user_id, 'Team Standup', 'Daily team standup meeting', NOW() + INTERVAL '1 day', NOW() + INTERVAL '1 day' + INTERVAL '30 minutes'),
    (v_user_id, 'Project Review', 'Review website redesign progress', NOW() + INTERVAL '2 days', NOW() + INTERVAL '2 days' + INTERVAL '1 hour'),
    (v_user_id, 'Client Call', 'Discuss mobile app requirements with client', NOW() + INTERVAL '3 days', NOW() + INTERVAL '3 days' + INTERVAL '45 minutes'),
    (v_user_id, 'Training Session', 'TypeScript advanced patterns training', NOW() + INTERVAL '4 days', NOW() + INTERVAL '4 days' + INTERVAL '2 hours'),
    (v_user_id, '1:1 with Manager', 'Weekly check-in with manager', NOW() + INTERVAL '5 days', NOW() + INTERVAL '5 days' + INTERVAL '30 minutes'),
    (v_user_id, 'Sprint Planning', 'Plan next sprint tasks and priorities', NOW() + INTERVAL '1 day' + INTERVAL '2 hours', NOW() + INTERVAL '1 day' + INTERVAL '3 hours'),
    (v_user_id, 'Code Review Session', 'Review pull requests with team', NOW() + INTERVAL '2 days' + INTERVAL '3 hours', NOW() + INTERVAL '2 days' + INTERVAL '4 hours'),
    (v_user_id, 'Design Review', 'Review new UI designs with design team', NOW() + INTERVAL '6 days', NOW() + INTERVAL '6 days' + INTERVAL '1 hour'),
    (v_user_id, 'Performance Review', 'Quarterly performance review', NOW() + INTERVAL '7 days', NOW() + INTERVAL '7 days' + INTERVAL '1 hour'),
    (v_user_id, 'Team Building', 'Monthly team building activity', NOW() + INTERVAL '10 days', NOW() + INTERVAL '10 days' + INTERVAL '3 hours');

  -- ============================================
  -- TASKS
  -- ============================================
  INSERT INTO public.tasks (user_id, title, description, status, priority, due_date, estimated_duration, actual_duration, project_id, goal_id) VALUES
    -- Website Redesign tasks
    (v_user_id, 'Design homepage mockup', 'Create initial homepage design mockups', 'COMPLETED', 'HIGH', NOW() - INTERVAL '5 days', 240, 180, (SELECT id FROM public.projects WHERE name = 'Website Redesign' AND user_id = v_user_id LIMIT 1), NULL),
    (v_user_id, 'Implement responsive layout', 'Make website fully responsive', 'IN_PROGRESS', 'HIGH', NOW() + INTERVAL '3 days', 480, NULL, (SELECT id FROM public.projects WHERE name = 'Website Redesign' AND user_id = v_user_id LIMIT 1), NULL),
    (v_user_id, 'Optimize images and assets', 'Compress and optimize all images', 'TODO', 'MEDIUM', NOW() + INTERVAL '7 days', 120, NULL, (SELECT id FROM public.projects WHERE name = 'Website Redesign' AND user_id = v_user_id LIMIT 1), NULL),
    (v_user_id, 'Write website copy', 'Create compelling copy for all pages', 'TODO', 'MEDIUM', NOW() + INTERVAL '5 days', 180, NULL, (SELECT id FROM public.projects WHERE name = 'Website Redesign' AND user_id = v_user_id LIMIT 1), NULL),
    (v_user_id, 'Set up analytics', 'Integrate Google Analytics and tracking', 'TODO', 'LOW', NOW() + INTERVAL '10 days', 90, NULL, (SELECT id FROM public.projects WHERE name = 'Website Redesign' AND user_id = v_user_id LIMIT 1), NULL),

    -- Mobile App tasks
    (v_user_id, 'Set up React Native project', 'Initialize React Native project with all dependencies', 'COMPLETED', 'URGENT', NOW() - INTERVAL '10 days', 120, 90, (SELECT id FROM public.projects WHERE name = 'Mobile App Development' AND user_id = v_user_id LIMIT 1), NULL),
    (v_user_id, 'Design app screens', 'Create UI designs for all app screens', 'IN_PROGRESS', 'URGENT', NOW() + INTERVAL '5 days', 480, NULL, (SELECT id FROM public.projects WHERE name = 'Mobile App Development' AND user_id = v_user_id LIMIT 1), NULL),
    (v_user_id, 'Implement authentication', 'Add user authentication flow', 'TODO', 'HIGH', NOW() + INTERVAL '7 days', 240, NULL, (SELECT id FROM public.projects WHERE name = 'Mobile App Development' AND user_id = v_user_id LIMIT 1), NULL),
    (v_user_id, 'Build main features', 'Implement core app functionality', 'TODO', 'HIGH', NOW() + INTERVAL '20 days', 960, NULL, (SELECT id FROM public.projects WHERE name = 'Mobile App Development' AND user_id = v_user_id LIMIT 1), NULL),
    (v_user_id, 'Test on iOS and Android', 'Comprehensive testing on both platforms', 'TODO', 'HIGH', NOW() + INTERVAL '30 days', 360, NULL, (SELECT id FROM public.projects WHERE name = 'Mobile App Development' AND user_id = v_user_id LIMIT 1), NULL),

    -- Learning tasks (linked to goals)
    (v_user_id, 'Complete TypeScript basics course', 'Finish fundamentals course on TypeScript', 'COMPLETED', 'HIGH', NOW() - INTERVAL '5 days', 300, 280, NULL, (SELECT id FROM public.goals WHERE name = 'Learn TypeScript' AND user_id = v_user_id LIMIT 1)),
    (v_user_id, 'Build TypeScript project', 'Create a small project using TypeScript', 'IN_PROGRESS', 'HIGH', NOW() + INTERVAL '10 days', 600, NULL, NULL, (SELECT id FROM public.goals WHERE name = 'Learn TypeScript' AND user_id = v_user_id LIMIT 1)),
    (v_user_id, 'Read atomic habits book', 'Read and take notes from Atomic Habits', 'TODO', 'MEDIUM', NOW() + INTERVAL '7 days', 240, NULL, NULL, (SELECT id FROM public.goals WHERE name = 'Read 24 Books This Year' AND user_id = v_user_id LIMIT 1)),
    (v_user_id, 'Market research for SaaS', 'Research competitors and market needs', 'COMPLETED', 'URGENT', NOW() - INTERVAL '15 days', 480, 420, NULL, (SELECT id FROM public.goals WHERE name = 'Launch SaaS Product' AND user_id = v_user_id LIMIT 1)),
    (v_user_id, 'Build MVP prototype', 'Create minimum viable product prototype', 'IN_PROGRESS', 'URGENT', NOW() + INTERVAL '30 days', 1200, NULL, NULL, (SELECT id FROM public.goals WHERE name = 'Launch SaaS Product' AND user_id = v_user_id LIMIT 1)),

    -- Standalone tasks
    (v_user_id, 'Review documentation', 'Review and update project documentation', 'TODO', 'MEDIUM', NOW() + INTERVAL '5 days', 180, NULL, NULL, NULL),
    (v_user_id, 'Fix login bug', 'Fix authentication issue on login page', 'TODO', 'HIGH', NOW() + INTERVAL '2 days', 120, NULL, NULL, NULL),
    (v_user_id, 'Update dependencies', 'Update all npm packages to latest versions', 'TODO', 'LOW', NOW() + INTERVAL '14 days', 60, NULL, NULL, NULL),
    (v_user_id, 'Prepare presentation', 'Create slides for client presentation', 'IN_PROGRESS', 'HIGH', NOW() + INTERVAL '3 days', 240, NULL, NULL, NULL),
    (v_user_id, 'Code review PR #123', 'Review pull request for new feature', 'TODO', 'MEDIUM', NOW() + INTERVAL '1 day', 90, NULL, NULL, NULL);

  -- ============================================
  -- ACTIVITY LOGS
  -- ============================================
  INSERT INTO public.activity_logs (user_id, event_type, entity_type, entity_id, metadata) VALUES
    (v_user_id, 'task_created', 'task', (SELECT id FROM public.tasks WHERE title = 'Design homepage mockup' AND user_id = v_user_id LIMIT 1), '{"title": "Design homepage mockup"}'::jsonb),
    (v_user_id, 'task_completed', 'task', (SELECT id FROM public.tasks WHERE title = 'Design homepage mockup' AND user_id = v_user_id LIMIT 1), '{"title": "Design homepage mockup", "duration": 180}'::jsonb),
    (v_user_id, 'goal_created', 'goal', (SELECT id FROM public.goals WHERE name = 'Learn TypeScript' AND user_id = v_user_id LIMIT 1), '{"name": "Learn TypeScript"}'::jsonb),
    (v_user_id, 'habit_created', 'habit', (SELECT id FROM public.habits WHERE name = 'Morning Meditation' AND user_id = v_user_id LIMIT 1), '{"name": "Morning Meditation"}'::jsonb),
    (v_user_id, 'project_created', 'project', (SELECT id FROM public.projects WHERE name = 'Website Redesign' AND user_id = v_user_id LIMIT 1), '{"name": "Website Redesign"}'::jsonb),
    (v_user_id, 'note_created', 'note', (SELECT id FROM public.notes WHERE title = 'Project Ideas' AND user_id = v_user_id LIMIT 1), '{"title": "Project Ideas"}'::jsonb),
    (v_user_id, 'calendar_event_created', 'calendar_event', (SELECT id FROM public.calendar_events WHERE title = 'Team Standup' AND user_id = v_user_id LIMIT 1), '{"title": "Team Standup"}'::jsonb),
    (v_user_id, 'task_updated', 'task', (SELECT id FROM public.tasks WHERE title = 'Implement responsive layout' AND user_id = v_user_id LIMIT 1), '{"status": "IN_PROGRESS"}'::jsonb),
    (v_user_id, 'milestone_completed', 'goal_milestone', (SELECT id FROM public.goal_milestones WHERE name = 'Complete Basics' AND user_id = v_user_id LIMIT 1), '{"name": "Complete Basics"}'::jsonb),
    (v_user_id, 'habit_completed', 'habit', (SELECT id FROM public.habits WHERE name = 'Morning Meditation' AND user_id = v_user_id LIMIT 1), '{"date": "' || (NOW() - INTERVAL '1 day')::date || '"}'::jsonb);

  RAISE NOTICE 'Seed data inserted successfully for user: %', v_user_id;
END $$;
