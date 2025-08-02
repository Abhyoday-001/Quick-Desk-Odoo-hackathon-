-- Seed data for Autodesk Help Desk application

-- Insert default categories
INSERT INTO categories (id, name, description, color) VALUES
    ('550e8400-e29b-41d4-a716-446655440001', 'Technical Support', 'Issues related to software, hardware, and technical problems', '#ef4444'),
    ('550e8400-e29b-41d4-a716-446655440002', 'Billing & Account', 'Questions about billing, payments, and account management', '#10b981'),
    ('550e8400-e29b-41d4-a716-446655440003', 'General Inquiry', 'General questions and information requests', '#6366f1'),
    ('550e8400-e29b-41d4-a716-446655440004', 'Feature Request', 'Suggestions for new features and improvements', '#f59e0b'),
    ('550e8400-e29b-41d4-a716-446655440005', 'Bug Report', 'Reports of software bugs and issues', '#8b5cf6');

-- Insert admin user (password: admin123)
INSERT INTO users (id, email, password_hash, first_name, last_name, role, company, is_active, email_verified) VALUES
    ('550e8400-e29b-41d4-a716-446655440010', 'admin@autodesk.com', '$2b$10$rOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQ', 'Admin', 'User', 'admin', 'Autodesk', true, true);

-- Insert sample agent user (password: agent123)
INSERT INTO users (id, email, password_hash, first_name, last_name, role, company, is_active, email_verified) VALUES
    ('550e8400-e29b-41d4-a716-446655440011', 'agent@autodesk.com', '$2b$10$rOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQ', 'Support', 'Agent', 'agent', 'Autodesk', true, true);

-- Insert sample regular user (password: user123)
INSERT INTO users (id, email, password_hash, first_name, last_name, role, company, is_active, email_verified) VALUES
    ('550e8400-e29b-41d4-a716-446655440012', 'user@company.com', '$2b$10$rOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQqQqQqQqOzJqQqQqQqQqQ', 'John', 'Doe', 'user', 'Tech Solutions Inc.', true, true);

-- Insert user preferences for all users
INSERT INTO user_preferences (user_id, email_notifications, push_notifications, ticket_updates, weekly_digest, marketing_emails) VALUES
    ('550e8400-e29b-41d4-a716-446655440010', true, true, true, true, false),
    ('550e8400-e29b-41d4-a716-446655440011', true, true, true, true, false),
    ('550e8400-e29b-41d4-a716-446655440012', true, false, true, true, false);

-- Insert sample knowledge base articles
INSERT INTO knowledge_articles (id, title, content, excerpt, category_id, author_id, is_published, is_featured, view_count, like_count) VALUES
    ('550e8400-e29b-41d4-a716-446655440020', 
     'How to Create Your First Support Ticket', 
     'Creating a support ticket is easy. Follow these steps: 1. Click on "Create Ticket" button, 2. Fill in the subject and description, 3. Select appropriate category and priority, 4. Attach any relevant files, 5. Submit your ticket.',
     'Learn how to create and submit your first support ticket in Autodesk.',
     '550e8400-e29b-41d4-a716-446655440003',
     '550e8400-e29b-41d4-a716-446655440010',
     true, true, 1250, 45),
    
    ('550e8400-e29b-41d4-a716-446655440021',
     'Understanding Ticket Statuses',
     'Ticket statuses help you track the progress of your support requests: Open - Newly created ticket, In Progress - Agent is working on it, Resolved - Issue has been fixed, Closed - Ticket is completed.',
     'A comprehensive guide to ticket statuses and what they mean.',
     '550e8400-e29b-41d4-a716-446655440003',
     '550e8400-e29b-41d4-a716-446655440011',
     true, true, 980, 32),
     
    ('550e8400-e29b-41d4-a716-446655440022',
     'Managing Your Account Settings',
     'You can update your profile information, change passwords, and manage notification preferences from your account settings page.',
     'How to update your profile, change passwords, and manage preferences.',
     '550e8400-e29b-41d4-a716-446655440002',
     '550e8400-e29b-41d4-a716-446655440010',
     true, false, 756, 28);

-- Insert sample tickets
INSERT INTO tickets (id, subject, description, status, priority, category_id, created_by, assigned_to) VALUES
    ('550e8400-e29b-41d4-a716-446655440030',
     'Unable to access dashboard after login',
     'I am experiencing issues accessing the main dashboard after successfully logging in. The page loads but shows a blank screen with no content. This started happening yesterday after the system update.',
     'in-progress',
     'high',
     '550e8400-e29b-41d4-a716-446655440001',
     '550e8400-e29b-41d4-a716-446655440012',
     '550e8400-e29b-41d4-a716-446655440011');

-- Insert sample ticket messages
INSERT INTO ticket_messages (id, ticket_id, user_id, content) VALUES
    ('550e8400-e29b-41d4-a716-446655440040',
     '550e8400-e29b-41d4-a716-446655440030',
     '550e8400-e29b-41d4-a716-446655440012',
     'I am experiencing issues accessing the main dashboard after successfully logging in. The page loads but shows a blank screen with no content. This started happening yesterday after the system update.'),
     
    ('550e8400-e29b-41d4-a716-446655440041',
     '550e8400-e29b-41d4-a716-446655440030',
     '550e8400-e29b-41d4-a716-446655440011',
     'Thank you for reporting this issue. I have assigned this ticket to our technical team. Can you please try clearing your browser cache and cookies, then attempt to log in again?'),
     
    ('550e8400-e29b-41d4-a716-446655440042',
     '550e8400-e29b-41d4-a716-446655440030',
     '550e8400-e29b-41d4-a716-446655440012',
     'I tried clearing the cache as suggested, but the issue persists. I have attached the browser console error log for your reference.'),
     
    ('550e8400-e29b-41d4-a716-446655440043',
     '550e8400-e29b-41d4-a716-446655440030',
     '550e8400-e29b-41d4-a716-446655440011',
     'Thanks for the error log. I can see the issue is related to a JavaScript conflict. Our development team is working on a fix. I will update you as soon as it is resolved.');
