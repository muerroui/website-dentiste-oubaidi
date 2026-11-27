process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const moreSites = [
  // French & International Business & Legal Directories
  'https://www.annuaire-avocats.fr/',
  'https://www.pagespro.com/',
  'https://www.societe.com/',
  'https://www.verif.com/',
  'https://www.pagesjaunes.fr/',
  'https://www.118000.fr/',
  'https://www.justacote.com/',
  'https://www.hoodspot.fr/',
  'https://www.gralon.net/',
  'https://www.indexa.fr/',
  'https://www.webrankinfo.com/annuaire/',
  'https://www.elannuaire.com/',
  'https://www.net-liens.com/',
  'https://www.annuaire-web-france.com/',
  'https://www.tagbox.fr/',
  'https://www.123annuaire.com/',
  'https://www.liens-utiles.org/',
  'https://www.costaud.net/',
  'https://www.compare-le-net.com/',
  'https://www.waaaouh.com/',
  'https://www.noogle.fr/',
  'https://www.dmoz-odp.org/',
  'https://www.curlie.org/',
  'https://www.botw.org/',
  'https://www.jayde.com/',
  'https://www.exactseek.com/',
  'https://www.somuch.com/',
  'https://www.cipinet.com/',
  'https://www.pegasusdirectory.com/',
  'https://www.marketingwebdirectory.com/',
  'https://www.prolinkdirectory.com/',
  'https://www.directoryworld.net/',
  'https://www.abc-directory.com/',
  'https://www.sitepromotiondirectory.com/'
];

async function probeMore() {
  const batchSize = 10;
  for (let i = 0; i < moreSites.length; i += batchSize) {
    const batch = moreSites.slice(i, i + batchSize);
    await Promise.all(batch.map(async (url) => {
      try {
        const res = await fetch(url, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          signal: AbortSignal.timeout(5000)
        });
        const text = await res.text();
        const hasCaptcha = /recaptcha|turnstile|hcaptcha|altcha|cloudflare|cf-challenge/i.test(text);
        const hasSubmit = /ajouter|inscrire|submit|proposer|soumettre|référencer|add/i.test(text);
        console.log(`[${res.status}] ${url} | submit:${hasSubmit} | captcha:${hasCaptcha}`);
      } catch (e) {
        console.log(`[ERR] ${url} | ${e.message}`);
      }
    }));
  }
}

probeMore();
