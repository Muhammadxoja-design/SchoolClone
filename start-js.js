#!/usr/bin/env node

import { spawn } from 'child_process';

// Kill any existing processes on port 5000
import { exec } from 'child_process';

exec('pkill -f "tsx server/index.ts" && pkill -f "node server/index.js"', (error) => {
  // Start the JavaScript server
  setTimeout(() => {
    const server = spawn('node', ['server/index.js'], {
      env: { ...process.env, NODE_ENV: 'development' },
      stdio: 'inherit',
      cwd: process.cwd()
    });

    server.on('close', (code) => {
      console.log(`Server process exited with code ${code}`);
    });
  }, 1000);
});