import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://jlehahpxokjdtdydeppj.supabase.co';
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

console.log('Supabase URL:', supabaseUrl);
console.log('Supabase Key exists:', !!supabaseKey);

if (!supabaseKey) {
  console.error('Missing Supabase anonymous key. Please check your .env file.');
  // For development, use a fallback or throw error
  throw new Error('Missing Supabase anonymous key. Please check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// Database table names
export const TABLES = {
  USERS: 'users',
  EXAMS: 'exams',
  APPLICATIONS: 'applications',
  NOTIFICATIONS: 'notifications',
  CALENDAR_EVENTS: 'calendar_events'
};