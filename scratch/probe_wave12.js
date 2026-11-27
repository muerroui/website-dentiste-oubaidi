const urls = [
  // Francophone / Moroccan / Legal / Business
  'https://maroc.yalwa.com/',
  'https://www.hg.org/',
  'https://www.gralon.net/annuaire/',
  'https://www.justacote.com/',
  'https://www.europages.fr/',
  'https://www.cylex-locale.fr/',
  'https://www.tuugo.fr/',
  'https://www.infobel.com/fr/morocco',
  'https://www.bladi.net/',
  'https://www.yabiladi.com/',
  'https://www.agoravox.fr/',
  'https://www.e-monsite.com/',
  'https://www.sitew.com/',
  'https://www.unblog.fr/',
  'https://www.blog4ever.com/',
  'https://www.pearltrees.com/',
  'https://www.netvibes.com/',
  'https://www.calameo.com/',
  'https://www.viadeo.com/',
  // High-DA Web 2.0 / Publishing / Curation / Community
  'https://www.tumblr.com/register',
  'https://www.livejournal.com/create',
  'https://www.webnode.com/',
  'https://www.strikingly.com/',
  'https://www.weebly.com/',
  'https://issuu.com/signup',
  'https://speakerdeck.com/signup',
  'https://www.diigo.com/sign-up',
  'https://www.instapaper.com/user/register',
  'https://start.me/',
  'https://www.symbaloo.com/',
  'https://www.protopage.com/',
  'https://www.folkd.com/',
  'https://www.librarything.com/',
  'https://www.instructables.com/',
  'https://hackaday.io/',
  'https://www.hackster.io/',
  'https://devpost.com/',
  'https://itch.io/register',
  'https://huggingface.co/join',
  'https://www.kaggle.com/',
  'https://www.flickr.com/',
  'https://www.behance.net/',
  'https://dribbble.com/signup/new',
  'https://www.patreon.com/signup',
  'https://www.f6s.com/',
  'https://gust.com/',
  'https://sourceforge.net/',
  'https://bitbucket.org/',
  'https://www.npmjs.com/signup',
  'https://hub.docker.com/signup',
  'https://padlet.com/',
  'https://coda.io/',
  'https://www.mindmeister.com/',
  // General Web Directories
  'https://www.directorycritic.com/',
  'https://www.jayde.com/',
  'https://www.pegasusdirectory.com/',
  'https://www.bedwan.com/',
  'https://www.1two.org/',
  'https://www.costaud.net/',
  'https://www.el-annuaire.com/',
  'https://www.annuaire-gratuit.com/'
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
      console.log(`${r.status}: ${r.url} (${r.err || ''})`);
    }
  }
})();
