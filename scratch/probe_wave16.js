const urls = [
  'https://www.figma.com/',
  'https://www.canva.com/',
  'https://miro.com/',
  'https://www.loom.com/',
  'https://tally.so/',
  'https://airtable.com/',
  'https://www.typeform.com/',
  'https://www.mendeley.com/',
  'https://archiveofourown.org/',
  'https://www.reddit.com/register/',
  'https://www.foursquare.com/',
  'https://www.bing.com/forbusiness/',
  'https://www.bladi.net/forum/',
  'https://www.yabiladi.com/forum/',
  'https://www.marocannonces.com/',
  'https://www.avito.ma/',
  'https://www.mubawab.ma/',
  'https://www.sarouty.ma/',
  'https://www.agenz.ma/',
  'https://www.dailymotion.com/',
  'https://www.scribd.com/',
  'https://www.slideshare.net/',
  'https://www.issuu.com/',
  'https://www.speakerdeck.com/',
  'https://www.prezi.com/',
  'https://www.emaze.com/',
  'https://www.visme.co/',
  'https://www.genially.com/',
  'https://www.behance.net/',
  'https://www.deviantart.com/'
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
