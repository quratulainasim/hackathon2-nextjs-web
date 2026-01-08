/**
 * Fix Session Table - Add Missing Token Column
 * Better Auth v1.4+ requires a token column in the session table
 */

const { Pool } = require('@neondatabase/serverless');
const fs = require('fs');
const path = require('path');

// Load .env.local manually
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const idx = line.indexOf('=');
    if (idx > 0) {
      const key = line.substring(0, idx).trim();
      const value = line.substring(idx + 1).trim();
      if (key && value) {
        process.env[key] = value;
      }
    }
  });
}

async function fixSessionTable() {
  console.log('Adding missing token column to session table...\n');

  if (!process.env.DATABASE_URL) {
    console.error('ERROR: DATABASE_URL environment variable is not set!');
    process.exit(1);
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  const client = await pool.connect();

  try {
    console.log('Connected to Neon database successfully!\n');

    // Read SQL file
    const sqlPath = path.join(__dirname, 'fix-session-table.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    // Execute fix
    console.log('Updating session table schema...');
    await client.query(sql);

    console.log('\n✓ Session table updated successfully!');
    console.log('✓ Token column added.');
    console.log('\nYou can now restart your dev server.\n');

  } catch (error) {
    console.error('\n✗ Update failed:', error.message);
    console.error('\nFull error:', error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

fixSessionTable();
