process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const wave10 = [
  // More Francophone & International Directories + Web 2.0
  'https://www.annuaire-web-france.com/',
  'https://www.meilleur-annuaire.fr/',
  'https://www.annuaire-du-web.com/',
  'https://www.web-annuaire.fr/',
  'https://www.mon-annuaire-web.com/',
  'https://www.top-annuaire.com/',
  'https://www.annuaire-net.fr/',
  'https://www.referencement-web.fr/',
  'https://www.annuaire-seo.fr/',
  'https://www.annuaire-sites.fr/',
  'https://www.annuaire-gratuit.org/',
  'https://www.les-annuaires.com/',
  'https://www.annuaire-liens-durs.com/',
  'https://www.liens-en-dur.com/',
  'https://www.annuaire-pro.com/',
  'https://www.annuaire-entreprises.fr/',
  'https://www.pages-jaunes.co/',
  'https://www.annuaire-maghreb.com/',
  'https://www.maroc-annuaires.com/',
  'https://www.casablanca-guide.com/',
  'https://www.rabat-annuaire.com/',
  // More High-DA Authority Sites, Q&A, Forums, Communities, Bookmarks
  'https://www.pearltrees.com/',
  'https://www.diigo.com/',
  'https://www.folkd.com/',
  'https://www.bibsonomy.org/',
  'https://www.citeulike.org/',
  'https://www.plurk.com/',
  'https://www.skyrock.com/',
  'https://www.over-blog.com/',
  'https://www.eklablog.com/',
  'https://www.hautetfort.com/',
  'https://www.centerblog.net/',
  'https://www.vefblog.net/',
  'https://www.unblog.fr/',
  'https://www.e-monsite.com/',
  'https://www.wifeo.com/',
  'https://www.webself.net/',
  'https://www.strikingly.com/',
  'https://www.weebly.com/',
  'https://www.carrd.co/',
  'https://www.ucraft.com/',
  'https://www.site123.com/',
  'https://www.mozello.com/',
  'https://www.webnode.fr/',
  'https://www.jimdo.com/',
  'https://www.tumblr.com/',
  'https://www.typepad.com/',
  'https://www.blogspot.com/',
  'https://www.kizoa.fr/',
  'https://www.dailymotion.com/'
];

async function probe() {
  const open = [];
  const batchSize = 15;
  for (let i = 0; i < wave10.length; i += batchSize) {
    const batch = wave10.slice(i, i + batchSize);
    await Promise.all(batch.map(async (url) => {
      try {
        const res = await fetch(url, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          signal: AbortSignal.timeout(5000)
        });
        const text = await res.text();
        const hasCaptcha = /recaptcha|turnstile|hcaptcha|altcha|cf-challenge|checking your browser/i.test(text);
        if (res.status === 200 && !hasCaptcha) {
          open.push(url);
          console.log(`[OPEN 200] ${url}`);
        }
      } catch (e) {}
    }));
  }
  console.log(`\n=== WAVE 10 OPEN 200: ${open.length} ===`);
}

probe();
