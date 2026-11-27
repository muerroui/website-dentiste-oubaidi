process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

const sites = [
  'https://www.annuaire-site.com/',
  'https://www.super-annuaire.com/',
  'https://www.toplien.fr/',
  'https://www.annuaire-referencement.com/',
  'https://annuaire-generaliste.net/'
];

async function inspectLinks() {
  for (const s of sites) {
    try {
      const res = await fetch(s, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      const html = await res.text();
      const matches = html.match(/<a[^>]+href=["']([^"']*(?:inscrire|proposer|ajouter|submit)[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi) || [];
      console.log(`\n=== ${s} ===`);
      matches.forEach(m => console.log(' ', m.trim()));
    } catch (e) {
      console.log(`Error ${s}:`, e.message);
    }
  }
}

inspectLinks();
