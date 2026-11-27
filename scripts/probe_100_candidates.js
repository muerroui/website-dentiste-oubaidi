process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const candidates = [
  // Moroccan & Maghreb directories / legal / business
  'https://www.telecontact.ma/',
  'https://www.marocannuaire.org/',
  'https://www.entreprises.ma/',
  'https://www.avocat.ma/',
  'https://www.avocats.ma/',
  'https://www.annuaire-avocats.ma/',
  'https://www.cabinet-avocat.ma/',
  'https://www.monavocat.ma/',
  'https://www.justice.gov.ma/',
  'https://www.annuaire-maroc.ma/',
  'https://www.pagesjaunes.ma/',
  'https://www.kompass.com/z/ma/',
  'https://www.goafricaonline.com/ma',
  'https://www.kerix.net/',
  'https://www.charika.ma/',
  'https://www.b2bmaroc.com/',
  'https://www.maroc-annuaire.com/',
  'https://www.maroc1000.com/',
  'https://www.casablanca-annuaire.com/',
  'https://www.mohammedia-annuaire.com/',
  'https://www.guide-maroc.net/',
  'https://www.annuaire-du-maroc.com/',
  'https://www.maroc-entreprises.com/',
  'https://www.annuairepro.ma/',
  'https://www.pro-maroc.com/',
  'https://www.maroc-business.com/',
  'https://www.lespagesduroyaume.com/',
  'https://www.marocweb.net/',
  'https://www.marocannonces.com/',
  'https://www.avito.ma/',
  'https://www.mabrouk.ma/',
  'https://www.findglocal.com/',
  'https://www.cybo.com/',
  'https://www.yalwa.ma/',
  'https://www.tuugo.me/',
  'https://www.cylex-locale.fr/',
  'https://www.hotfrog.com/',
  'https://www.brownbook.net/',
  'https://www.iglobal.co/',
  'https://www.enrollbusiness.com/',
  'https://www.merchantcircle.com/',
  'https://www.b2bco.com/',
  'https://www.businessdirectory.cc/',
  'https://www.a-zbusinessfinder.com/',
  'https://www.africanadvice.com/',
  'https://www.2findlocal.com/',
  'https://www.infobel.com/',
  'https://www.opendi.com/',
  'https://www.tupalo.com/',
  'https://www.showmelocal.com/',
  'https://www.spoke.com/',
  'https://www.provenexpert.com/',
  'https://www.trustpilot.com/',
  'https://www.bark.com/',
  'https://www.sortlist.com/',
  'https://www.clutch.co/',
  'https://www.goodfirms.co/'
];

async function probeAll() {
  const results = [];
  const batchSize = 10;
  for (let i = 0; i < candidates.length; i += batchSize) {
    const batch = candidates.slice(i, i + batchSize);
    await Promise.all(batch.map(async (url) => {
      try {
        const res = await fetch(url, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          signal: AbortSignal.timeout(6000)
        });
        const text = await res.text();
        const hasCaptcha = /recaptcha|turnstile|hcaptcha|altcha|cloudflare|cf-challenge/i.test(text);
        const hasSubmit = /ajouter|inscrire|submit|add business|register|proposer|créer|sign up|signup/i.test(text);
        console.log(`[${res.status}] ${url} | submit:${hasSubmit} | captcha:${hasCaptcha}`);
        results.push({ url, status: res.status, hasSubmit, hasCaptcha });
      } catch (e) {
        console.log(`[ERR] ${url} | ${e.message}`);
      }
    }));
  }
}

probeAll();
