const urls = [
  'https://justpaste.it/',
  'https://pastelink.net/',
  'https://bento.me/',
  'https://bio.link/',
  'https://allmylinks.com/',
  'https://feedlink.io/',
  'https://tap.bio/',
  'https://c8ke.com/',
  'https://www.clippings.me/',
  'https://authory.com/',
  'https://webflow.com/',
  'https://www.framer.com/',
  'https://dorik.com/',
  'https://tilda.cc/',
  'https://www.portfoliobox.net/',
  'https://www.journoportfolio.com/',
  'https://straw.page/',
  'https://mmm.page/',
  'https://www.blogger.com/',
  'https://www.scoop.it/',
  'https://www.slideshare.net/',
  'https://www.academia.edu/',
  'https://www.researchgate.net/',
  'https://independent.academia.edu/',
  'https://www.zotero.org/',
  'https://www.mendeley.com/',
  'https://www.figshare.com/',
  'https://zenodo.org/',
  'https://osf.io/',
  'https://www.wattpad.com/',
  'https://www.smashwords.com/',
  'https://www.lulu.com/',
  'https://www.blurb.com/',
  'https://www.patreon.com/',
  'https://www.ko-fi.com/',
  'https://www.podbean.com/',
  'https://www.spreaker.com/',
  'https://www.buzzsprout.com/',
  'https://anchor.fm/',
  'https://www.listennotes.com/'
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
