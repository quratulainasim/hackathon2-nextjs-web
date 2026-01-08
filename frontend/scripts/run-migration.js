/**
 * Better Auth Database Migration Runner
 *
 * This script connects to the Neon database and creates all required tables.
 * Run with: node scripts/run-migration.js
 *
 * Make sure DATABASE_URL is set in your environment or .env.local
 */

const { Pool } = require('@neondatabase/serverless');
const fs = require('fs');
const path = require('path');

// Load .env.local manually
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split('=');
    if (key && valueParts.length > 0) {
      process.env[key.trim()] = valueParts.join('=').trim();
    }
  });
}

async function runMigration() {
  console.log('Starting Better Auth database migration...\n');

  // Verify environment variables
  if (!process.env.DATABASE_URL) {
    console.error('ERROR: DATABASE_URL environment variable is not set!');
    console.error('Please check your .env.local file.');
    process.exit(1);
  }

  // Create Neon database pool
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  const client = await pool.connect();

  try {
    // Client is already connected from pool.connect()
    console.log('Connected to Neon database successfully!\n');

    // Read migration SQL
    const sqlPath = path.join(__dirname, 'migrate.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    // Execute migration
    console.log('Creating Better Auth tables...');
    await client.query(sql);

    console.log('\n✓ Migration completed successfully!');
    console.log('✓ All Better Auth tables have been created.');
    console.log('\nYou can now run: npm run dev\n');

  } catch (error) {
    console.error('\n✗ Migration failed:', error.message);
    console.error('\nFull error:', error);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

runMigration();
