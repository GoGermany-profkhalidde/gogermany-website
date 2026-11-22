import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
const supabaseApiKey = (process.env.SUPABASE_API_KEY || '').trim();

export const supabase =
  supabaseUrl && supabaseApiKey
    ? createClient(supabaseUrl, supabaseApiKey)
    : null;

/**
 * Tests the Supabase connection against a table in your Supabase project.
 * Set SUPABASE_TEST_TABLE in your environment or pass a table name directly.
 */
export async function testSupabaseConnection(
  tableName = (process.env.SUPABASE_TEST_TABLE || 'students').trim()
) {
  if (!supabase) {
    console.warn(
      'Supabase not configured: set SUPABASE_URL and SUPABASE_API_KEY in your environment variables.'
    );
    return { connected: false, data: null, error: new Error('Missing Supabase credentials') };
  }

  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .limit(1);

  if (error) {
    console.error('Connection error:', error.message);
    return { connected: false, data: null, error };
  }

  console.log('Connected:', data);
  return { connected: true, data, error: null };
}

// Allow running `node db.js` directly to test the Supabase connection
const isDirectRun =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.endsWith('db.js');

if (isDirectRun) {
  void testSupabaseConnection();
}

export default supabase;
