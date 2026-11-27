const urls = [
  'https://e-rdv.ma/',
  'https://avocatpro.ma/',
  'https://leads.ma/',
  'https://www.tagdirectory.net/',
  'https://www.findinhive.com/',
  'https://www.b2bmap.com/',
  'https://submit.ma/',
  'https://locaged.com/',
  'https://www.brownbook.net/',
  'https://www.enrollbusiness.com/',
  'https://www.cybo.com/',
  'https://www.storeboard.com/',
  'https://www.spoke.com/',
  'https://www.bizcommunity.com/',
  'https://www.africabusinesspages.com/',
  'https://www.pegasusdirectory.com/',
  'https://www.somuch.com/',
  'https://www.submissionwebdirectory.com/',
  'https://www.exactseek.com/',
  'https://www.abilogic.com/',
  'https://www.free-website-directory.com/',
  'https://www.worldweb-directory.com/',
  'https://www.links2go.com/',
  'https://www.dmoz-odp.org/',
  'https://www.curlie.org/',
  'https://www.jasmine-directory.com/',
  'https://www.botw.org/',
  'https://www.hotvsnot.com/',
  'https://www.gimpsy.com/',
  'https://www.familyfriendlysites.com/'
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
