import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://ikwwulpuirwqlzsmhwba.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImQ1ZjY5MWQ2LWJhYzctNGI5OC1hMTc3LWExY2E3MTc1Zjk3OCJ9.eyJwcm9qZWN0SWQiOiJpa3d3dWxwdWlyd3FsenNtaHdiYSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY3ODA5NjcwLCJleHAiOjIwODMxNjk2NzAsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.gZFT9TEF1sBr65AXXPgvf9lQ_ZzeoskjH90YKl7xHog';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };