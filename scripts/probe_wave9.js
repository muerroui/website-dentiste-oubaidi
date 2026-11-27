process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const wave9 = [
  // Francophone & European Directories & Business Portals
  'https://www.web-libre.org/',
  'https://www.annuaire-web-2000.com/',
  'https://www.net-addict.com/',
  'https://www.liens-internes.com/',
  'https://www.annuaire-belge.com/',
  'https://www.annuaire-suisse.ch/',
  'https://www.annuaire-quebec.com/',
  'https://www.mon-annuaire.fr/',
  'https://www.referencement-gratuit.fr/',
  'https://www.annuaire-gratuit.fr/',
  'https://www.le-bon-annuaire.com/',
  'https://www.annuaire-entreprises.net/',
  'https://www.societes-maroc.com/',
  'https://www.annuaire-casablanca.com/',
  'https://www.maroc-telecontact.com/',
  'https://www.pages-jaunes-maroc.com/',
  // High-DA Profile, Bookmarking, Community & Blogging Sites
  'https://www.diigo.com/',
  'https://www.scoop.it/',
  'https://flipboard.com/',
  'https://mix.com/',
  'https://wakelet.com/',
  'https://padlet.com/',
  'https://trello.com/',
  'https://about.me/',
  'https://mastodon.social/',
  'https://bsky.app/',
  'https://threads.net/',
  'https://www.quora.com/',
  'https://www.livejournal.com/',
  'https://www.dreamwidth.org/',
  'https://www.blogger.com/',
  'https://www.penzu.com/',
  'https://www.evernote.com/',
  'https://www.simplenote.com/',
  'https://www.zoho.com/',
  'https://www.wix.com/',
  'https://www.webflow.com/',
  'https://www.squarespace.com/',
  'https://www.ghost.org/',
  'https://www.hashnode.com/',
  'https://www.dev.to/',
  'https://www.minds.com/',
  'https://www.gab.com/',
  'https://www.vk.com/',
  'https://www.ok.ru/',
  'https://www.taringa.net/',
  'https://www.wattpad.com/',
  'https://www.archiveofourown.org/',
  'https://www.goodreads.com/',
  'https://www.librarything.com/',
  'https://www.last.fm/',
  'https://www.imdb.com/',
  'https://www.letterboxd.com/'
];

async function probe() {
  const open = [];
  const batchSize = 15;
  for (let i = 0; i < wave9.length; i += batchSize) {
    const batch = wave9.slice(i, i + batchSize);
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
  console.log(`\n=== WAVE 9 OPEN 200: ${open.length} ===`);
}

probe();
