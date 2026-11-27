const fs = require('fs');

let csv = fs.readFileSync('google-business/nap-directories-tracker.csv', 'utf8');

// Update sahha.ma if not updated
if (csv.includes('sahha.ma,https://sahha.ma,Moroccan Health Directory,skipped_complex')) {
  csv = csv.replace(
    'sahha.ma,https://sahha.ma,Moroccan Health Directory,skipped_complex,Advisor callback form requiring INPE + Ordre manual verification; no self-serve form',
    'sahha.ma,https://pro.sahha.ma/contact?sujet=inscription-pro,Morocco Health Directory,submitted_pending_review,"Free Decouverte tier submitted on pro.sahha.ma with complete Dr. Younes Oubaidi Kenitra NAP, Demande envoyee"'
  );
  fs.writeFileSync('google-business/nap-directories-tracker.csv', csv);
}

function parseLine(line) {
  let entries = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      entries.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  entries.push(current);
  return entries;
}

const lines = fs.readFileSync('google-business/nap-directories-tracker.csv', 'utf8').trim().split('\n');
const stats = {};
const successful = [];

const SUCCESS_STATUSES = [
  'live_verified',
  'live_published',
  'submitted_pending_review',
  'submitted_pending_otp',
  'submitted_verified',
  'submitted'
];

for (let i = 1; i < lines.length; i++) {
  const row = parseLine(lines[i]);
  const status = row[3];
  stats[status] = (stats[status] || 0) + 1;
  if (SUCCESS_STATUSES.includes(status)) {
    successful.push({ dir: row[0], url: row[1], status: status, notes: row[4] });
  }
}

console.log('Stats:', stats);
console.log(`\n========================================`);
console.log(`TOTAL SUBMITTED / VERIFIED LISTINGS: ${successful.length}`);
console.log(`========================================\n`);
successful.forEach((s, idx) => console.log(`${idx + 1}. [${s.status}] ${s.dir}`));
