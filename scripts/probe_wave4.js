process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const list = [
  'https://www.annuaire-site.com/',
  'https://www.super-annuaire.com/',
  'https://www.bonweb.fr/',
  'https://www.toplien.fr/',
  'https://www.weblinker.fr/',
  'https://www.annuaire-referencement.com/',
  'https://www.annuaire-des-sites.fr/',
  'https://www.annuaire-francophone.net/',
  'https://www.elannuaire.net/',
  'https://annuaire-generaliste.net/'
];

async function probe() {
  for (const u of list) {
    try {
      const res = await fetch(u, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
        signal: AbortSignal.timeout(5000)
      });
      const text = await res.text();
      const hasRecaptcha = text.includes('recaptcha') || text.includes('g-recaptcha');
      const hasTurnstile = text.includes('turnstile') || text.includes('challenges.cloudflare.com');
      const hasSubmit = text.includes('inscrire') || text.includes('proposer') || text.includes('ajouter') || text.includes('submit');
      console.log(`${u} -> status: ${res.status}, submit: ${hasSubmit}, recaptcha: ${hasRecaptcha}, turnstile: ${hasTurnstile}`);
    } catch (e) {
      console.log(`${u} -> ERR: ${e.message}`);
    }
  }
}

probe();
