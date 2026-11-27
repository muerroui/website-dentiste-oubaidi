const urls = [
  'https://www.annuaire-annuaire.com',
  'http://www.maxannu.com/',
  'https://www.megaref.net',
  'https://colonelreyel.fr/',
  'https://buzz.vunet.fr/',
  'https://www.adl-le-salon.fr',
  'https://annuaire-pro.stradion.fr/',
  'https://theoueb.com/',
  'https://francesurf.net/',
  'https://avis-site-internet.com',
  'http://annuaire-panda.fr/',
  'https://www.annuref.fr/',
  'https://troidecis.fr/',
  'http://www.liens-internes.com',
  'https://www.utiliens.fr/',
  'https://www.utilref.fr/',
  'https://www.utilannu.fr',
  'https://www.annuaireliens.com/',
  'https://www.annutop.fr/',
  'https://accrochcoeur.fr/',
  'https://www.utilweb.fr/',
  'http://www.jusseo.com',
  'https://www.clic-annuaire.com/',
  'http://www.kangooroo.fr/',
  'https://www.me-trouver.com/',
  'http://www.next-annuaire.fr/',
  'https://afrik.infos.st/',
  'https://suivant.net/',
  'http://www.bloc-annuaire.fr',
  'https://hiseo.fr',
  'https://www.weecs.fr'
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
