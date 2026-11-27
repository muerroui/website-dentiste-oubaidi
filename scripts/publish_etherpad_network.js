process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');
const path = require('path');

const OUT_JSON = 'C:\\Users\\ERROUISSI\\.gemini\\antigravity\\brain\\09b7b210-a8d1-4095-b5df-b656893f7775\\scratch\\etherpad_network_batch.json';
const CSV_PATH = path.join(process.cwd(), 'google-business', 'nap-directories-tracker.csv');
const PAD_SLUG = 'mimosasmile-kenitra';
const MAX_NEW = parseInt(process.argv[2] || '140', 10);
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

const NAP_TEXT = [
  '# Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra',
  '',
  'Clinique dentaire moderne dirigée par le Dr. Younes Oubaidi, Chirurgien-Dentiste au centre de Kénitra (Maroc).',
  '',
  '## Coordonnées Officielles (NAP)',
  '- Établissement : Mimosa Smile - Clinique Dentaire Dr. Oubaidi',
  '- Praticien : Dr. Younes Oubaidi',
  '- Adresse : 23 Avenue Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, Maroc',
  '- Téléphone Fixe : +212 530 59 48 00 (05 30 59 48 00)',
  '- Mobile / WhatsApp / Urgences : +212 675 47 72 37 (06 75 47 72 37)',
  '- Email Contact : contact@mimosasmile.ma',
  '- Site Web Officiel : https://mimosasmile.ma/',
  '',
  '## Spécialités & Soins Dentaires',
  '- Implantologie dentaire et réhabilitation prothétique',
  '- Orthodontie invisible par aligneurs transparents',
  '- Facettes dentaires céramiques & esthétique du sourire',
  '- Soins conservateurs, parodontologie et urgences dentaires à Kénitra'
].join('\n');

const SECOND_LEVEL_TLDS = new Set([
  'co.uk', 'org.uk', 'ac.uk', 'gov.uk', 'me.uk',
  'com.br', 'org.br', 'net.br', 'edu.br',
  'asso.fr', 'nom.fr', 'gouv.fr',
  'co.jp', 'ne.jp', 'or.jp', 'ac.jp',
  'com.au', 'org.au', 'edu.au',
  'co.za', 'org.za', 'com.mx', 'com.ar', 'com.tr'
]);

function getRootDomain(hostname) {
  const parts = hostname.toLowerCase().replace(/^www\./, '').split('.').filter(Boolean);
  if (parts.length <= 2) return parts.join('.');
  const lastTwo = parts.slice(-2).join('.');
  if (SECOND_LEVEL_TLDS.has(lastTwo) && parts.length >= 3) {
    return parts.slice(-3).join('.');
  }
  return lastTwo;
}

function tldScore(hostname) {
  if (hostname.endsWith('.fr')) return 1;
  if (hostname.endsWith('.org')) return 2;
  if (hostname.endsWith('.edu')) return 3;
  if (hostname.endsWith('.eu')) return 4;
  if (hostname.endsWith('.ch')) return 5;
  if (hostname.endsWith('.be')) return 6;
  if (hostname.endsWith('.ca')) return 7;
  if (hostname.endsWith('.de')) return 8;
  if (hostname.endsWith('.uk')) return 9;
  if (hostname.endsWith('.net')) return 10;
  if (hostname.endsWith('.com')) return 11;
  return 12;
}

function parseLine(line) {
  const entries = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') { current += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      entries.push(current); current = '';
    } else {
      current += char;
    }
  }
  entries.push(current);
  return entries;
}

function loadUsedDomains() {
  const usedHosts = new Set();
  const usedRoots = new Set();
  const lines = fs.readFileSync(CSV_PATH, 'utf8').trim().split(/\r?\n/);
  for (let i = 1; i < lines.length; i++) {
    const row = parseLine(lines[i]);
    const raw = (row[0] || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
    if (!raw) continue;
    usedHosts.add(raw);
    if (raw.includes('.')) usedRoots.add(getRootDomain(raw));
  }
  return { usedHosts, usedRoots };
}

async function fetchCandidates(usedHosts, usedRoots) {
  const byRoot = new Map();

  // 1. Official CHATONS Etherpad directory (pages 0..3)
  for (let p = 0; p < 4; p++) {
    try {
      const r = await fetch(`https://www.chatons.org/search/by-service?field_software_target_id=224&page=${p}`, {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(7000)
      });
      const html = await r.text();
      for (const m of html.matchAll(/href="(https:\/\/[^"]+)"/gi)) {
        try {
          const u = new URL(m[1]);
          const h = u.hostname.replace(/^www\./, '').toLowerCase();
          if (/chatons\.org|w3\.org|drupal|creativecommons|framapiaf|twitter|matrix\.to/i.test(h)) continue;
          if (/^\d+\.\d+\.\d+\.\d+$/.test(h) || h === 'localhost') continue;
          const root = getRootDomain(h);
          if (usedHosts.has(h) || usedRoots.has(root)) continue;
          if (!byRoot.has(root)) byRoot.set(root, { host: h, origin: u.origin, root, source: 'chatons' });
        } catch {}
      }
    } catch {}
  }

  // 2. Global Etherpad Scanner live public instances API
  try {
    const r = await fetch('https://ether-scan.stefans-entwicklerecke.de/api/instances', {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(10000)
    });
    const data = await r.json();
    const list = Array.isArray(data.instances) ? data.instances : [];
    console.log(`Loaded ${list.length} total entries from ether-scan API.`);
    for (const item of list) {
      if (!item || !item.name || !item.scan || item.scan.is_public !== true) continue;
      if (!item.name.startsWith('https://')) continue;
      try {
        const u = new URL(item.name);
        const h = u.hostname.replace(/^www\./, '').toLowerCase();
        if (/^\d+\.\d+\.\d+\.\d+$/.test(h) || h === 'localhost' || !h.includes('.')) continue;
        const root = getRootDomain(h);
        if (usedHosts.has(h) || usedRoots.has(root)) continue;
        if (!byRoot.has(root)) byRoot.set(root, { host: h, origin: u.origin, root, source: 'scanner' });
      } catch {}
    }
  } catch (e) {
    console.error('Error loading ether-scan API:', e.message);
  }

  const sorted = [...byRoot.values()].sort((a, b) => {
    if (a.source !== b.source) return a.source === 'chatons' ? -1 : 1;
    const sa = tldScore(a.host);
    const sb = tldScore(b.host);
    if (sa !== sb) return sa - sb;
    return a.host.localeCompare(b.host);
  });

  return sorted;
}

async function publishOne(cand) {
  const padUrl = `${cand.origin}/p/${PAD_SLUG}`;
  const importUrl = `${padUrl}/import`;
  const exportUrl = `${padUrl}/export/txt`;

  try {
    const form = new FormData();
    form.append('file', new Blob([NAP_TEXT], { type: 'text/plain' }), 'mimosa-smile-kenitra.txt');

    const postRes = await fetch(importUrl, {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(6000)
    });

    if (postRes.status >= 400) return null;

    const getRes = await fetch(exportUrl, {
      method: 'GET',
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(6000)
    });
    if (getRes.status !== 200) return null;

    const txt = await getRes.text();
    const isHtml = /<html|<!doctype/i.test(txt);
    if (!isHtml && txt.includes('Mimosa Smile') && txt.includes('mimosasmile.ma')) {
      return {
        dir: cand.host,
        url: padUrl,
        category: 'Authority Profile / Web 2.0',
        status: 'live_published',
        notes: `Citation publique Etherpad (${cand.source}, domaine racine ${cand.root}) vérifiée HTTP 200 (/export/txt relu) avec NAP complet et lien https://mimosasmile.ma/`
      };
    }
  } catch {}
  return null;
}

async function main() {
  const { usedHosts, usedRoots } = loadUsedDomains();
  const candidates = await fetchCandidates(usedHosts, usedRoots);
  console.log(`Filtered unique root-domain public HTTPS candidates: ${candidates.length} (target cap: ${MAX_NEW})`);

  const verified = [];
  let cursor = 0;
  const CONCURRENCY = 10;

  async function worker() {
    while (cursor < candidates.length && verified.length < MAX_NEW) {
      const idx = cursor++;
      const cand = candidates[idx];
      const res = await publishOne(cand);
      if (res && verified.length < MAX_NEW) {
        verified.push(res);
        console.log(`[${verified.length}/${MAX_NEW}] PASS ${res.dir} -> ${res.url}`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  fs.writeFileSync(OUT_JSON, JSON.stringify(verified, null, 2), 'utf8');
  console.log(`\nDone! Verified & saved ${verified.length} distinct root-domain Etherpad citations to ${OUT_JSON}`);
}

main();
