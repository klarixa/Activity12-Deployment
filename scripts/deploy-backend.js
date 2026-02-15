#!/usr/bin/env node

const chalk = require('chalk');
const fs = require('fs');

// NOTE: With Vercel, frontend and backend deploy together.
// Vercel handles both static files AND serverless functions (API routes)
// from a single project. No separate backend deployment needed!

console.log(chalk.blue('Quest Tracker Backend Deployment'));
console.log(chalk.gray('================================================'));
console.log('');
console.log(chalk.green('With Vercel, your backend deploys automatically!'));
console.log('');
console.log(chalk.gray('How it works:'));
console.log(chalk.gray('  1. Your Express server is in frontend/server.js'));
console.log(chalk.gray('  2. api/index.js exports it as a Vercel serverless function'));
console.log(chalk.gray('  3. vercel.json routes all requests to it'));
console.log(chalk.gray('  4. When you deploy, both frontend and backend go live together'));
console.log('');
console.log(chalk.yellow('To deploy everything:'));
console.log(chalk.white('  npm run deploy'));
console.log('');
console.log(chalk.yellow('Or deploy via the Vercel dashboard:'));
console.log(chalk.white('  1. Go to https://vercel.com/new'));
console.log(chalk.white('  2. Import your GitHub repository'));
console.log(chalk.white('  3. Click Deploy'));

// =============================================================================
// TODO 2: Build Process Setup (Medium) - COMPLETED
// =============================================================================
// OBJECTIVE: Add pre-deployment checks
//
// WHAT TO DO:
// 1. Check that all required files exist (package.json, vercel.json, api/index.js)
// 2. Verify Node.js version is 18+
// 3. Run a basic syntax check on server.js
// =============================================================================

function runPreDeploymentChecks() {
  console.log(chalk.yellow('Running pre-deployment checks...'));

  // 1. Check required files
  const requiredFiles = ['package.json', 'vercel.json', 'api/index.js'];
  const missingFiles = requiredFiles.filter(file => !fs.existsSync(file));

  if (missingFiles.length > 0) {
    console.log(chalk.red('❌ Missing required files: ' + missingFiles.join(', ')));
    return false;
  }
  console.log(chalk.green('✓ All required files found'));

  // 2. Verify Node.js version
  const version = process.version;
  const majorVersion = parseInt(version.slice(1).split('.')[0]);
  if (majorVersion < 18) {
    console.log(chalk.red(`❌ Node.js version must be 18+. Current version: ${version}`));
    return false;
  }
  console.log(chalk.green(`✓ Node.js version is valid (${version})`));

  // 3. Syntax check on server.js
  const serverPath = 'frontend/server.js';
  if (fs.existsSync(serverPath)) {
    try {
      const { execSync } = require('child_process');
      execSync(`node --check ${serverPath}`, { stdio: 'pipe' });
      console.log(chalk.green('✓ Syntax check passed for server.js'));
    } catch (error) {
      console.log(chalk.red('❌ Syntax error in frontend/server.js'));
      console.log(chalk.gray(error.message));
      return false;
    }
  } else {
    console.log(chalk.yellow('⚠ frontend/server.js not found, skipping syntax check'));
  }

  return true;
}

if (runPreDeploymentChecks()) {
  console.log(chalk.green('\nPre-deployment checks passed!'));
} else {
  console.log(chalk.red('\nPre-deployment checks failed. Please fix the issues before deploying.'));
  process.exit(1);
}
