process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

const OUT_JSON = 'C:\\Users\\ERROUISSI\\.gemini\\antigravity\\brain\\09b7b210-a8d1-4095-b5df-b656893f7775\\scratch\\etherpads_lot2.json';
const PAD_SLUG = 'mimosasmile-kenitra';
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
  '- Mobile / WhatsApp / Urgences : +212 787 43 05 42 (07 87 43 05 42)',
  '- Email Contact : contact@mimosasmile.ma',
  '- Site Web Officiel : https://mimosasmile.ma/',
  '',
  '## Spécialités & Soins Dentaires',
  '- Implantologie dentaire et réhabilitation prothétique',
  '- Orthodontie invisible par aligneurs transparents',
  '- Facettes dentaires céramiques & esthétique du sourire',
  '- Soins conservateurs, parodontologie et urgences dentaires à Kénitra'
].join('\n');

async function mapLimit(items, limit, fn) {
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

async function publishEtherpad(host) {
  const padUrl = `https://${host}/p/${PAD_SLUG}`;
  const importUrl = `${padUrl}/import`;
  const exportUrl = `${padUrl}/export/txt`;

  try {
    const form = new FormData();
    form.append('file', new Blob([NAP_TEXT], { type: 'text/plain' }), 'mimosa-smile-kenitra.txt');

    const postRes = await fetch(importUrl, {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(8000)
    });

    const verifyRes = await fetch(exportUrl, {
      method: 'GET',
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(8000)
    });
    const text = await verifyRes.text();

    if (verifyRes.status === 200 && text.includes('Mimosa Smile') && text.includes('mimosasmile.ma')) {
      console.log(`[PASS] ${host} (import HTTP ${postRes.status}, export HTTP 200 verified) -> ${padUrl}`);
      return {
        dir: host,
        url: padUrl,
        category: 'Authority Profile / Web 2.0',
        status: 'live_published',
        notes: `Citation publique Etherpad vérifiée HTTP 200 (/export/txt relu) avec NAP complet du Dr. Younes Oubaidi et lien https://mimosasmile.ma/`
      };
    }
    console.log(`[FAIL] ${host} (import ${postRes.status}, export ${verifyRes.status}, hasNAP=${text.includes('Mimosa Smile') && text.includes('mimosasmile.ma')})`);
  } catch (e) {
    console.log(`[ERR]  ${host}: ${e.message}`);
  }
  return null;
}

async function main() {
  const hosts = [
    'pad.aquilenet.fr',
    'pad.tetaneutral.net',
    'pad.partipirate.org',
    'pad.globenet.org',
    'pad.le-filament.com',
    'pad.milkywan.fr',
    'pad.myceliandre.fr',
    'etherpad.opendev.org'
  ];

  const results = (await mapLimit(hosts, 4, publishEtherpad)).filter(Boolean);
  fs.writeFileSync(OUT_JSON, JSON.stringify(results, null, 2), 'utf8');
  console.log(`\nSaved ${results.length} verified Lot 2 Etherpad citations to ${OUT_JSON}`);
}

main();
