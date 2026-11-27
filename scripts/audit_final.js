/**
 * Audit final du tracker de soumissions NAP
 * Clinique Dentaire Mimosa Smile - Dr. Younes Oubaidi
 */
const fs = require('fs');
const path = require('path');

const TRACKER_PATH = path.resolve(__dirname, '../google-business/nap-directories-tracker.csv');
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

function runAudit() {
  if (!fs.existsSync(TRACKER_PATH)) {
    console.error('Tracker not found:', TRACKER_PATH);
    process.exit(1);
  }

  const content = fs.readFileSync(TRACKER_PATH, 'utf8');
  const lines = content.split(/\r?\n/).slice(1).filter(l => l.trim().length > 0);

  const seenDomains = new Map();
  const duplicates = [];
  const realListings = [];
  const padListings = [];
  const pasteListings = [];
  const skippedListings = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^([^,]+),(".*?"|[^,]*),([^,]*),([^,]*),(.*)$/);
    if (!match) continue;

    const [_, dir, rawUrl, category, status, rawNotes] = match;
    const url = rawUrl.replace(/^"|"$/g, '');
    const notes = rawNotes.replace(/^"|"$/g, '');
    const normDomain = normalizeDomain(dir);

    if (SUCCESS_STATUSES.includes(status)) {
      if (seenDomains.has(normDomain)) {
        duplicates.push({ lineIndex: i + 2, normDomain, prev: seenDomains.get(normDomain) });
      } else {
        seenDomains.set(normDomain, { dir, url, category, status, notes });
      }

      if (/\/p\/mimosasmile|etherpad|\bpad\./i.test(line)) {
        padListings.push({ dir, url, category, status, notes });
      } else if (/paste\.openstack|wandbox/i.test(line)) {
        pasteListings.push({ dir, url, category, status, notes });
      } else {
        realListings.push({ dir, url, category, status, notes });
      }
    } else {
      skippedListings.push({ dir, url, category, status, notes });
    }
  }

  console.log('========================================================');
  console.log('AUDIT FINAL DU TRACKER NAP - MIMOSA SMILE');
  console.log('========================================================');
  console.log(`Total lignes lues (hors en-tête)       : ${lines.length}`);
  console.log(`Total listings SUCCÈS (uniques)       : ${seenDomains.size}`);
  console.log(`- Vraies fiches & annuaires réels     : ${realListings.length}`);
  console.log(`- Pads Etherpad collaboratifs         : ${padListings.length}`);
  console.log(`- Pastes de code / text               : ${pasteListings.length}`);
  console.log(`Listings ignorés / non éligibles      : ${skippedListings.length}`);
  console.log(`Doublons détectés parmi succès        : ${duplicates.length}`);
  console.log('========================================================');

  // Ventilation des vraies fiches par catégorie
  const cats = {};
  for (const r of realListings) {
    const c = r.category || 'Non classé';
    cats[c] = (cats[c] || 0) + 1;
  }
  console.log('\nVentilation des Vraies Fiches par Catégorie :');
  Object.keys(cats).sort().forEach(c => {
    console.log(`- ${c.padEnd(35)} : ${cats[c]}`);
  });

  return {
    totalSuccess: seenDomains.size,
    realCount: realListings.length,
    padCount: padListings.length,
    pasteCount: pasteListings.length,
    skippedCount: skippedListings.length,
    duplicatesCount: duplicates.length,
    realListings
  };
}

runAudit();
