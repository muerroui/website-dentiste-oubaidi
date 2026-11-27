const fs = require('fs');
const path = require('path');

const content = fs.readFileSync(path.resolve(__dirname, '../google-business/nap-directories-tracker.csv'), 'utf8');
const lines = content.split(/\r?\n/).slice(1).filter(l => l.trim().length > 0);
const valid = ['live_verified', 'live_published', 'submitted_pending_review', 'submitted_pending_otp', 'submitted_verified', 'submitted'];
const seen = new Set();
const items = [];

lines.forEach(line => {
  const match = line.match(/^([^,]+),(".*?"|[^,]*),([^,]*),([^,]*),(.*)$/);
  if (!match) return;
  const [_, dir, u, cat, st, notes] = match;
  if (valid.includes(st) && !seen.has(dir.toLowerCase()) && !/etherpad|paste\.openstack|wandbox/i.test(line)) {
    seen.add(dir.toLowerCase());
    items.push({
      dir,
      url: u.replace(/^"|"$/g, ''),
      cat,
      st,
      notes: notes.replace(/^"|"$/g, '')
    });
  }
});

console.log(`Found ${items.length} clean listings:`);
items.forEach((it, i) => {
  console.log(`${i+1}. [${it.dir}] (${it.cat}) -> ${it.url}`);
});
