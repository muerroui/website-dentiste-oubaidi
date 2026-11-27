process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const targets = [
  'https://www.goafricaonline.com/ma/inscription',
  'https://afrikta.com/add-listing/',
  'https://gulfyp.com/add-listing/',
  'https://marocproguide.com/ajouter-une-entreprise/',
  'https://annuairesocietes.ma/ajouter-votre-entreprise/',
  'https://mumtaz.ma/inscription/',
  'https://clinaxis.ma/inscrire-un-centre/'
];

async function probe() {
  for (const t of targets) {
    try {
      const res = await fetch(t, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
      });
      console.log(t, res.status);
      const text = await res.text();
      const hasRecaptcha = text.includes('recaptcha') || text.includes('g-recaptcha');
      const hasTurnstile = text.includes('turnstile') || text.includes('challenges.cloudflare.com');
      console.log(`  -> length: ${text.length}, recaptcha: ${hasRecaptcha}, turnstile: ${hasTurnstile}`);
    } catch (e) {
      console.log(t, 'err:', e.message);
    }
  }
}

probe();
