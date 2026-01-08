/**
 * Better Auth Setup Verification Script
 *
 * This script checks that all configuration is correct before starting development.
 * Run with: node scripts/verify-setup.js
 */

const fs = require('fs');
const path = require('path');
const { Client } = require('pg');

// ANSI color codes
const RED = '\x1b[31m';
const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const RESET = '\x1b[0m';

let hasErrors = false;
let hasWarnings = false;

function logSuccess(message) {
  console.log(`${GREEN}✓${RESET} ${message}`);
}

function logError(message) {
  console.log(`${RED}✗${RESET} ${message}`);
  hasErrors = true;
}

function logWarning(message) {
  console.log(`${YELLOW}⚠${RESET} ${message}`);
  hasWarnings = true;
}

function logInfo(message) {
  console.log(`  ${message}`);
}

// Load environment variables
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

console.log('\n🔍 Better Auth Setup Verification\n');
console.log('═'.repeat(50));

// Check 1: Environment Variables
console.log('\n1. Environment Variables');
console.log('─'.repeat(50));

if (!fs.existsSync(envPath)) {
  logError('.env.local file not found');
  logInfo('Run: cp .env.example .env.local');
} else {
  logSuccess('.env.local file exists');
}

if (!process.env.DATABASE_URL) {
  logError('DATABASE_URL not set');
} else {
  logSuccess('DATABASE_URL is set');
  if (!process.env.DATABASE_URL.includes('sslmode=require')) {
    logWarning('DATABASE_URL should include ?sslmode=require for Neon');
  } else {
    logSuccess('DATABASE_URL includes sslmode=require');
  }
}

if (!process.env.BETTER_AUTH_SECRET) {
  logError('BETTER_AUTH_SECRET not set');
} else if (process.env.BETTER_AUTH_SECRET.includes('placeholder') ||
           process.env.BETTER_AUTH_SECRET.length < 32) {
  logError('BETTER_AUTH_SECRET is weak or placeholder');
  logInfo('Generate: node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'base64\'))"');
} else {
  logSuccess('BETTER_AUTH_SECRET is set and secure');
}

if (!process.env.NEXT_PUBLIC_APP_URL) {
  logError('NEXT_PUBLIC_APP_URL not set');
} else {
  logSuccess(`NEXT_PUBLIC_APP_URL is set: ${process.env.NEXT_PUBLIC_APP_URL}`);
}

// Check 2: File Structure
console.log('\n2. File Structure');
console.log('─'.repeat(50));

const requiredFiles = [
  { path: 'src/lib/auth.ts', name: 'Server auth config' },
  { path: 'src/lib/auth-client.ts', name: 'Client auth config' },
  { path: 'src/app/api/auth/[...all]/route.ts', name: 'Auth route handler' },
  { path: 'src/middleware.ts', name: 'Middleware' },
  { path: 'src/app/signup/page.tsx', name: 'Sign-up page' },
  { path: 'src/app/signin/page.tsx', name: 'Sign-in page' },
  { path: 'src/app/dashboard/page.tsx', name: 'Dashboard page' },
];

for (const { path: filePath, name } of requiredFiles) {
  const fullPath = path.join(__dirname, '..', filePath);
  if (fs.existsSync(fullPath)) {
    logSuccess(`${name} exists`);
  } else {
    logError(`${name} not found at ${filePath}`);
  }
}

// Check 3: Configuration Content
console.log('\n3. Configuration Content');
console.log('─'.repeat(50));

// Check server auth config
const authPath = path.join(__dirname, '..', 'src', 'lib', 'auth.ts');
if (fs.existsSync(authPath)) {
  const authContent = fs.readFileSync(authPath, 'utf8');

  if (authContent.includes('nextCookies')) {
    logSuccess('Server auth imports nextCookies');
  } else {
    logError('Server auth missing nextCookies import');
    logInfo('Add: import { nextCookies } from "better-auth/next-js"');
  }

  if (authContent.includes('plugins') && authContent.includes('nextCookies()')) {
    logSuccess('Server auth uses nextCookies() plugin');
  } else {
    logError('Server auth missing nextCookies() plugin');
    logInfo('Add: plugins: [nextCookies()]');
  }
}

// Check client auth config
const authClientPath = path.join(__dirname, '..', 'src', 'lib', 'auth-client.ts');
if (fs.existsSync(authClientPath)) {
  const authClientContent = fs.readFileSync(authClientPath, 'utf8');

  if (authClientContent.includes('/api/auth')) {
    logSuccess('Client auth baseURL includes /api/auth');
  } else {
    logError('Client auth baseURL missing /api/auth path');
    logInfo('Fix: baseURL: process.env.NEXT_PUBLIC_APP_URL + "/api/auth"');
  }
}

// Check route handler
const routePath = path.join(__dirname, '..', 'src', 'app', 'api', 'auth', '[...all]', 'route.ts');
if (fs.existsSync(routePath)) {
  const routeContent = fs.readFileSync(routePath, 'utf8');

  if (routeContent.includes('toNextJsHandler')) {
    logSuccess('Route handler uses toNextJsHandler');
  } else {
    logError('Route handler missing toNextJsHandler');
  }

  if (routeContent.includes('GET') && routeContent.includes('POST')) {
    logSuccess('Route handler exports GET and POST');
  } else {
    logWarning('Route handler should export both GET and POST');
  }
}

// Check 4: Database Connection and Tables
console.log('\n4. Database Connection');
console.log('─'.repeat(50));

async function checkDatabase() {
  if (!process.env.DATABASE_URL) {
    logError('Cannot check database - DATABASE_URL not set');
    return;
  }

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });

  try {
    await client.connect();
    logSuccess('Database connection successful');

    // Check for required tables
    const requiredTables = ['user', 'session', 'account', 'verification'];
    let allTablesExist = true;

    for (const table of requiredTables) {
      const result = await client.query(
        `SELECT EXISTS (SELECT FROM pg_tables WHERE tablename = $1)`,
        [table]
      );

      if (result.rows[0].exists) {
        logSuccess(`Table "${table}" exists`);
      } else {
        logError(`Table "${table}" not found`);
        allTablesExist = false;
      }
    }

    if (!allTablesExist) {
      logInfo('Run migration: node scripts/run-migration.js');
    }

  } catch (error) {
    logError(`Database connection failed: ${error.message}`);
    logInfo('Check DATABASE_URL and network connectivity');
  } finally {
    await client.end();
  }
}

// Check 5: Dependencies
console.log('\n5. Dependencies');
console.log('─'.repeat(50));

const packagePath = path.join(__dirname, '..', 'package.json');
if (fs.existsSync(packagePath)) {
  const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

  const requiredDeps = {
    'better-auth': '^1.4.10',
    'pg': '^8.16.0',
    'next': '^15.0.0',
  };

  for (const [dep, version] of Object.entries(requiredDeps)) {
    if (packageJson.dependencies[dep]) {
      logSuccess(`${dep} installed`);
    } else {
      logError(`${dep} not installed`);
      logInfo(`Run: npm install ${dep}`);
    }
  }
}

// Run database checks
checkDatabase().then(() => {
  console.log('\n' + '═'.repeat(50));

  if (hasErrors) {
    console.log(`\n${RED}❌ Setup has errors - please fix before continuing${RESET}\n`);
    process.exit(1);
  } else if (hasWarnings) {
    console.log(`\n${YELLOW}⚠️  Setup has warnings - review before continuing${RESET}\n`);
    process.exit(0);
  } else {
    console.log(`\n${GREEN}✅ Setup verification passed! Ready to start development${RESET}\n`);
    console.log('Next steps:');
    console.log('  1. npm run dev');
    console.log('  2. Visit http://localhost:3000');
    console.log('  3. Test sign-up at /signup');
    console.log('  4. Test sign-in at /signin\n');
    process.exit(0);
  }
});
