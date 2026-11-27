const fs = require('fs');
const path = require('path');

const TARGET = 300;
const CSV_PATH = path.join(process.cwd(), 'google-business', 'nap-directories-tracker.csv');
const SUCCESS_STATUSES = [
  'live_verified',
  'live_published',
  'submitted_pending_review',
  'submitted_pending_otp',
  'submitted_verified',
  'submitted'
];

function parseLine(line) {
  const entries = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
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

function normDomain(d) {
  return String(d || '')
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0];
}

function normUrl(u) {
  return String(u || '')
    .trim()
    .toLowerCase()
    .replace(/\/+$/, '');
}

function cleanField(v) {
  return String(v || '').replace(/[\r\n]+/g, ' ').trim();
}

function formatCsvField(v, forceQuote = false) {
  const cleaned = cleanField(v);
  if (forceQuote || cleaned.includes(',') || cleaned.includes('"')) {
    return `"${cleaned.replace(/"/g, '""')}"`;
  }
  return cleaned;
}

function main() {
  const jsonPath = process.argv[2];
  if (!jsonPath) {
    console.error('Usage: node scripts/upsert_tracker.js <entries.json>');
    process.exit(1);
  }

  const rawEntries = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  if (!Array.isArray(rawEntries)) {
    console.error('JSON input must be an array of { dir, url, category, status, notes }');
    process.exit(1);
  }

  let csvContent = fs.readFileSync(CSV_PATH, 'utf8');
  if (!csvContent.endsWith('\n')) {
    csvContent += '\n';
  }

  const existingLines = csvContent.trim().split(/\r?\n/);
  const successfulDomains = new Set();
  const successfulUrls = new Set();

  for (let i = 1; i < existingLines.length; i++) {
    if (!existingLines[i].trim()) continue;
    const row = parseLine(existingLines[i]);
    const dom = normDomain(row[0]);
    const urlNorm = normUrl(row[1]);
    const status = cleanField(row[3]);
    if (SUCCESS_STATUSES.includes(status)) {
      if (dom) successfulDomains.add(dom);
      if (urlNorm) successfulUrls.add(urlNorm);
    }
  }

  const toAppend = [];
  for (const item of rawEntries) {
    const dir = cleanField(item.dir || item.directory);
    const norm = normDomain(dir);
    const url = cleanField(item.url);
    const uNorm = normUrl(url);
    const category = cleanField(item.category || item.cat || 'Directory');
    const status = cleanField(item.status);
    const notes = cleanField(item.notes);

    if (!norm || !status) {
      console.warn(`SKIP invalid entry: ${JSON.stringify(item)}`);
      continue;
    }

    if (successfulDomains.has(norm)) {
      console.warn(`WARNING duplicate successful domain refused: ${dir} (normalized: ${norm})`);
      continue;
    }
    if (SUCCESS_STATUSES.includes(status) && uNorm && uNorm.length > 8 && successfulUrls.has(uNorm)) {
      console.warn(`WARNING duplicate successful URL refused: ${url}`);
      continue;
    }

    const line = [
      formatCsvField(dir),
      formatCsvField(url),
      formatCsvField(category),
      formatCsvField(status),
      formatCsvField(notes, true)
    ].join(',');

    toAppend.push(line);
    if (SUCCESS_STATUSES.includes(status)) {
      successfulDomains.add(norm);
      if (uNorm && uNorm.length > 8) successfulUrls.add(uNorm);
    }
  }

  if (toAppend.length > 0) {
    csvContent = csvContent + toAppend.join('\n') + '\n';
    fs.writeFileSync(CSV_PATH, csvContent, 'utf8');
    console.log(`Appended ${toAppend.length} row(s) to tracker CSV.`);
  } else {
    console.log('No new rows appended.');
  }

  const updatedLines = fs.readFileSync(CSV_PATH, 'utf8').trim().split(/\r?\n/);
  const stats = {};
  const successful = [];
  for (let i = 1; i < updatedLines.length; i++) {
    if (!updatedLines[i].trim()) continue;
    const row = parseLine(updatedLines[i]);
    const status = row[3];
    stats[status] = (stats[status] || 0) + 1;
    if (SUCCESS_STATUSES.includes(status)) {
      successful.push({ dir: row[0], url: row[1], status, notes: row[4] });
    }
  }

  const remaining = Math.max(0, TARGET - successful.length);
  console.log('Stats:', stats);
  console.log(`TOTAL SUBMITTED / VERIFIED LISTINGS: ${successful.length}`);
  console.log(`REMAINING TO REACH ${TARGET}: ${remaining}`);
}

main();
