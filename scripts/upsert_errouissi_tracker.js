/**
 * Upsert script pour le tracker NAP de Cabinet Maître Abderrazak Errouissi
 */
const fs = require('fs');
const path = require('path');

const TRACKER_PATH = path.resolve(__dirname, '../cabinet-errouissi/nap-errouissi-tracker.csv');
const SUCCESS_STATUSES = [
  'live_verified',
  'live_published',
  'submitted_pending_review',
  'submitted_pending_otp',
  'submitted_verified',
  'submitted'
];

function normalizeDomain(dir) {
  if (!dir) return '';
  return dir.trim().toLowerCase().replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/.*$/, '');
}

function normalizeUrl(url) {
  if (!url) return '';
  return url.trim().toLowerCase().replace(/\/+$/, '');
}

function parseCSVLine(line) {
  const match = line.match(/^([^,]+),(".*?"|[^,]*),([^,]*),([^,]*),(.*)$/);
  if (!match) return null;
  return {
    dir: match[1],
    url: match[2].replace(/^"|"$/g, ''),
    category: match[3],
    status: match[4],
    notes: match[5].replace(/^"|"$/g, '')
  };
}

function main() {
  const jsonArg = process.argv[2];
  if (!jsonArg) {
    console.error('Usage: node scripts/upsert_errouissi_tracker.js <json-file>');
    process.exit(1);
  }

  const newEntries = JSON.parse(fs.readFileSync(path.resolve(jsonArg), 'utf8'));
  let trackerText = '';
  if (fs.existsSync(TRACKER_PATH)) {
    trackerText = fs.readFileSync(TRACKER_PATH, 'utf8');
  } else {
    trackerText = 'directory,url,category,status,notes\n';
  }

  const lines = trackerText.split(/\r?\n/).filter(l => l.trim().length > 0);
  const header = lines[0];
  const existingRows = lines.slice(1).map(parseCSVLine).filter(Boolean);

  const seenSuccessfulDomains = new Set();
  const seenSuccessfulUrls = new Set();

  for (const r of existingRows) {
    if (SUCCESS_STATUSES.includes(r.status)) {
      seenSuccessfulDomains.add(normalizeDomain(r.dir));
      if (r.url && r.url !== 'N/A' && r.url !== 'none') {
        seenSuccessfulUrls.add(normalizeUrl(r.url));
      }
    }
  }

  const appended = [];

  for (const e of newEntries) {
    const normDom = normalizeDomain(e.dir);
    const normU = normalizeUrl(e.url);
    const isSuccess = SUCCESS_STATUSES.includes(e.status);

    if (isSuccess && (seenSuccessfulDomains.has(normDom) || (normU && seenSuccessfulUrls.has(normU)))) {
      console.log(`WARNING duplicate successful domain/URL refused: ${e.dir} (${normDom})`);
      continue;
    }

    if (isSuccess) {
      seenSuccessfulDomains.add(normDom);
      if (normU) seenSuccessfulUrls.add(normU);
    }

    const cleanNotes = (e.notes || '').replace(/[\r\n]+/g, ' ').replace(/"/g, '""');
    const cleanUrl = (e.url || '').trim();
    const csvLine = `${e.dir},"${cleanUrl}",${e.category || ''},${e.status || ''},"${cleanNotes}"`;
    appended.push(csvLine);
  }

  if (appended.length > 0) {
    fs.appendFileSync(TRACKER_PATH, appended.join('\n') + '\n', 'utf8');
    console.log(`Appended ${appended.length} row(s) to Errouissi tracker CSV.`);
  } else {
    console.log('No new rows appended.');
  }

  // Print current stats
  const allRows = [...existingRows, ...appended.map(parseCSVLine).filter(Boolean)];
  const stats = {};
  let totalSuccess = 0;
  for (const r of allRows) {
    stats[r.status] = (stats[r.status] || 0) + 1;
    if (SUCCESS_STATUSES.includes(r.status)) totalSuccess++;
  }
  console.log('Stats:', stats);
  console.log('TOTAL SUBMITTED / VERIFIED LISTINGS:', totalSuccess);
}

main();
