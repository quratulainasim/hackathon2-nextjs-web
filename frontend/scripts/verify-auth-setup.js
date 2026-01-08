/**
 * Complete Auth Setup Verification
 * Checks all requirements for Better Auth to work properly
 */

const { Pool } = require('@neondatabase/serverless');
const fs = require('fs');
const path = require('path');

// Load environment variables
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

async function verifySetup() {
  console.log('🔍 Better Auth Setup Verification\n');
  console.log('=' .repeat(50));

  let allChecks = true;

  // Check 1: Environment variables
  console.log('\n1. Environment Variables:');
  const requiredEnvVars = ['DATABASE_URL', 'BETTER_AUTH_SECRET', 'NEXT_PUBLIC_APP_URL'];
  requiredEnvVars.forEach(varName => {
    if (process.env[varName]) {
      console.log(`   ✓ ${varName} is set`);
    } else {
      console.log(`   ✗ ${varName} is MISSING`);
      allChecks = false;
    }
  });

  // Check 2: Database connection
  console.log('\n2. Database Connection:');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  let client;

  try {
    client = await pool.connect();
    console.log('   ✓ Successfully connected to Neon database');

    // Check 3: Required tables
    console.log('\n3. Database Tables:');
    const requiredTables = ['user', 'session', 'account', 'verification'];
    const tablesResult = await client.query(`
      SELECT table_name FROM information_schema.tables
      WHERE table_schema='public'
      ORDER BY table_name
    `);
    const existingTables = tablesResult.rows.map(r => r.table_name);

    requiredTables.forEach(tableName => {
      if (existingTables.includes(tableName)) {
        console.log(`   ✓ Table "${tableName}" exists`);
      } else {
        console.log(`   ✗ Table "${tableName}" is MISSING`);
        allChecks = false;
      }
    });

    // Check 4: Session table schema
    console.log('\n4. Session Table Schema:');
    const requiredColumns = ['id', 'token', 'expiresAt', 'userId', 'ipAddress', 'userAgent'];
    const columnsResult = await client.query(`
      SELECT column_name FROM information_schema.columns
      WHERE table_name='session'
    `);
    const existingColumns = columnsResult.rows.map(r => r.column_name);

    requiredColumns.forEach(colName => {
      if (existingColumns.includes(colName)) {
        console.log(`   ✓ Column "${colName}" exists`);
      } else {
        console.log(`   ✗ Column "${colName}" is MISSING`);
        allChecks = false;
      }
    });

    // Check 5: Dependencies
    console.log('\n5. NPM Dependencies:');
    const packageJsonPath = path.join(__dirname, '..', 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    const requiredDeps = ['better-auth', 'kysely', 'kysely-postgres-js', 'postgres'];

    requiredDeps.forEach(dep => {
      if (packageJson.dependencies[dep]) {
        console.log(`   ✓ ${dep} is installed`);
      } else {
        console.log(`   ✗ ${dep} is MISSING`);
        allChecks = false;
      }
    });

  } catch (error) {
    console.log('   ✗ Database connection failed:', error.message);
    allChecks = false;
  } finally {
    if (client) client.release();
    await pool.end();
  }

  // Final result
  console.log('\n' + '='.repeat(50));
  if (allChecks) {
    console.log('\n✅ ALL CHECKS PASSED! Your auth setup is ready.\n');
    console.log('You can now run: npm run dev\n');
    process.exit(0);
  } else {
    console.log('\n❌ SOME CHECKS FAILED! Please fix the issues above.\n');
    process.exit(1);
  }
}

verifySetup();
