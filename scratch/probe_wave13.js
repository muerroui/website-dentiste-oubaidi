const urls = [
  'https://www.annuaires-actifs.fr/',
  'https://www.pressbay.net/',
  'https://www.annuaireseo.com/',
  'https://www.businessfes.com/',
  'https://www.mumtaz.ma/',
  'https://www.maroc-annuaire.com/',
  'https://www.maroc1000.com/',
  'https://www.indexmaroc.com/',
  'https://www.marocannonces.com/',
  'https://www.justia.com/',
  'https://www.hierosgamos.com/',
  'https://www.expertlaw.com/',
  'https://www.bingplaces.com/',
  'https://www.slides.com/',
  'https://www.trello.com/',
  'https://www.flipboard.com/',
  'https://www.slashdot.org/',
  'https://archiveofourown.org/',
  'https://www.coursera.org/',
  'https://www.edx.org/',
  'https://hubpages.com/',
  'https://www.pinterest.com/',
  'https://www.quora.com/',
  'https://www.reddit.com/register/',
  'https://www.crunchbase.com/',
  'https://www.dailymotion.com/',
  'https://www.twitch.tv/',
  'https://soundcloud.com/',
  'https://www.last.fm/',
  'https://www.goodreads.com/',
  'https://www.udemy.com/',
  'https://www.skillshare.com/',
  'https://www.producthunt.com/',
  'https://www.indiehackers.com/',
  'https://hashnode.com/',
  'https://dev.to/',
  'https://mastodon.social/',
  'https://www.scoop.it/',
  'https://www.allmyfaves.com/',
  'https://www.pearltrees.com/',
  'https://www.papaly.com/',
  'https://www.linktree.com/',
  'https://linktr.ee/',
  'https://about.me/',
  'https://www.authorstream.com/',
  'https://www.4shared.com/',
  'https://www.mediafire.com/',
  'https://www.wattpad.com/',
  'https://www.fanfiction.net/',
  'https://www.ted.com/',
  'https://www.kickstarter.com/',
  'https://www.indiegogo.com/',
  'https://www.gofundme.com/',
  'https://www.change.org/',
  'https://www.care2.com/',
  'https://www.couchsurfing.com/',
  'https://www.meetup.com/',
  'https://www.eventful.com/',
  'https://www.yelp.com/',
  'https://www.foursquare.com/'
];

(async () => {
  const results = await Promise.all(urls.map(async (u) => {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 7000);
      const res = await fetch(u, {
        signal: ctrl.signal,
        redirect: 'follow',
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/124.0.0.0 Safari/537.36' }
      });
      clearTimeout(t);
      const text = await res.text();
      const hasCaptcha = /recaptcha|hcaptcha|turnstile|cf-challenge|just a moment/i.test(text);
      return { url: u, status: res.status, finalUrl: res.url, hasCaptcha };
    } catch (e) {
      return { url: u, status: 'ERR', err: e.message };
    }
  }));
  for (const r of results) {
    if (r.status === 200 && !r.hasCaptcha) {
      console.log(`OPEN 200: ${r.url} -> ${r.finalUrl}`);
    } else if (r.status === 200) {
      console.log(`CAPTCHA/CF 200: ${r.url}`);
    } else {
      console.log(`${r.status}: ${r.url}`);
    }
  }
})();
