const fs = require('fs');

const lines = fs.readFileSync('google-business/nap-directories-tracker.csv', 'utf8').trim().split('\n');
const entries = [];
for (let i = 1; i < lines.length; i++) {
  const parts = lines[i].split(',');
  entries.push({ dir: parts[0], url: parts[1], cat: parts[2], status: parts[3] });
}

console.log('Total entries:', entries.length);
const maroc = entries.filter(e => e.cat && e.cat.toLowerCase().includes('maroc'));
console.log('Total Moroccan entries in tracker:', maroc.length);
const pendingMaroc = maroc.filter(e => e.status.includes('pending') || e.status === 'live_published' || e.status === 'submitted');
console.log('Successful / Pending Moroccan entries:', pendingMaroc.length);

// Let's print out what failed or was skipped among Moroccan directories
const skippedMaroc = maroc.filter(e => e.status.startsWith('skipped'));
console.log('\nSkipped Moroccan entries:');
skippedMaroc.forEach(e => console.log(`- ${e.dir}: ${e.status}`));
