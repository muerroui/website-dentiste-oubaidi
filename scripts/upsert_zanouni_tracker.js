const fs = require('fs');
const path = require('path');

const trackerPath = path.join(__dirname, '..', 'centre-dermatologie-zanouni', 'nap-zanouni-tracker.csv');
const inputFile = process.argv[2];

if (!inputFile) {
  console.error('Usage: node scripts/upsert_zanouni_tracker.js <json-file>');
  process.exit(1);
}

const entries = JSON.parse(fs.readFileSync(inputFile, 'utf8'));

function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

function escapeCsv(val) {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

const existingLines = fs.existsSync(trackerPath)
  ? fs.readFileSync(trackerPath, 'utf8').split(/\r?\n/).filter(Boolean)
  : ['directory,url,category,status,nap_present,backlink_present,notes'];

const header = existingLines[0];
const rows = existingLines.slice(1).map(parseCsvLine);
const seenDirs = new Set(rows.map(r => (r[0] || '').toLowerCase().replace(/^www\./, '')));
const seenUrls = new Set(rows.map(r => (r[1] || '').toLowerCase()));

let added = 0;
for (const e of entries) {
  const normDir = (e.dir || '').toLowerCase().replace(/^www\./, '');
  const normUrl = (e.url || '').toLowerCase();
  if ((normDir && seenDirs.has(normDir)) || (normUrl && seenUrls.has(normUrl))) {
    continue;
  }
  rows.push([
    e.dir,
    e.url,
    e.category || '',
    e.status || '',
    e.nap_present || 'Oui',
    e.backlink_present || 'Oui',
    e.notes || ''
  ]);
  if (normDir) seenDirs.add(normDir);
  if (normUrl) seenUrls.add(normUrl);
  added++;
}

const out = [header, ...rows.map(r => r.map(escapeCsv).join(','))].join('\n') + '\n';
fs.writeFileSync(trackerPath, out, 'utf8');

const stats = {};
for (const r of rows) {
  const st = r[3] || 'unknown';
  stats[st] = (stats[st] || 0) + 1;
}
console.log(`Appended ${added} row(s) to Zanouni tracker CSV.`);
console.log('Stats:', stats);
console.log('TOTAL ENTRIES:', rows.length);
