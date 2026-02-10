const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://gkowznycjuooffowpmwk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdrd3puY3ljanVvb2Zmb3dwbXdrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA1Mzg2NDYsImV4cCI6MjA4NjExNDY0Nn0.5VIQmxVS7BrHfMpJ0H3Z8C-KP0c2X8zI6p0Q4kK8pWE';

const supabase = createClient(supabaseUrl, supabaseKey);

async function applySeed() {
  try {
    const sqlFile = fs.readFileSync('./supabase/migrations/20260209000000_seed_data.sql', 'utf8');
    
    // Split SQL into individual statements
    const statements = sqlFile
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    console.log(`Found ${statements.length} SQL statements to execute`);

    // Execute each statement
    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i] + ';';
      console.log(`Executing statement ${i + 1}/${statements.length}...`);
      
      const { error } = await supabase.rpc('exec_sql', { sql: statement });
      
      if (error) {
        console.error(`Error on statement ${i + 1}:`, error);
      } else {
        console.log(`✓ Statement ${i + 1} executed`);
      }
    }
    
    console.log('Seed data application complete!');
  } catch (error) {
    console.error('Error applying seed:', error.message);
  }
}

applySeed();
