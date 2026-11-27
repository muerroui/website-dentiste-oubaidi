const fs = require('fs');
const html = fs.readFileSync('scratch/anotepad.html', 'utf8');

const lines = html.split('\n');
lines.forEach((l, i) => {
  if (l.includes('<script') || l.includes('action=') || l.includes('/note/')) {
    console.log(`${i+1}: ${l.trim()}`);
  }
});
