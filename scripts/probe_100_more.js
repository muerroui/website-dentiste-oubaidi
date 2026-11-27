process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const candidates = [
  // High-DA Profile, Portfolio, Tech & Publishing Platforms
  'https://linktr.ee/',
  'https://about.me/',
  'https://codepen.io/',
  'https://replit.com/',
  'https://glitch.com/',
  'https://dev.to/',
  'https://hashnode.com/',
  'https://speakerdeck.com/',
  'https://www.slideshare.net/',
  'https://issuu.com/',
  'https://www.scribd.com/',
  'https://www.behance.net/',
  'https://dribbble.com/',
  'https://www.flickr.com/',
  'https://www.quora.com/',
  'https://www.reddit.com/',
  'https://www.pinterest.com/',
  'https://www.producthunt.com/',
  'https://www.crunchbase.com/',
  'https://wellfound.com/',
  'https://www.f6s.com/',
  'https://www.xing.com/',
  'https://www.viadeo.com/',
  'https://hub.docker.com/',
  'https://pypi.org/',
  'https://www.npmjs.com/',
  'https://rubygems.org/',
  'https://huggingface.co/',
  'https://kaggle.com/',
  'https://www.deviantart.com/',
  'https://500px.com/',
  'https://unsplash.com/',
  'https://vimeo.com/',
  'https://soundcloud.com/',
  'https://www.mixcloud.com/',
  'https://audiomack.com/',
  'https://bandcamp.com/',
  'https://www.twitch.tv/',
  'https://kick.com/',
  'https://www.dailymotion.com/',
  // Bio links & Social Hubs
  'https://campsite.bio/',
  'https://beacons.ai/',
  'https://direct.me/',
  'https://shorby.com/',
  'https://milkshake.app/',
  'https://withkoji.com/',
  'https://snipfeed.co/',
  'https://linkpop.com/',
  'https://lynx.bio/',
  'https://bio.fm/',
  'https://lnk.to/',
  'https://many.link/',
  'https://contactinbio.com/',
  'https://flow.page/',
  'https://znap.link/',
  'https://lynkfire.com/',
  'https://ffm.bio/',
  'https://solo.to/',
  // Legal, Real Estate & Business Directories (FR / MA / Global)
  'https://www.avocat-immo.com/',
  'https://www.juriste-maroc.com/',
  'https://www.maroc-juridique.com/',
  'https://www.annuaire-avocat.fr/',
  'https://www.conseil-juridique.net/',
  'https://www.avocat-conseil.com/',
  'https://www.annuaire-immobilier.fr/',
  'https://www.immobilier-maroc.ma/',
  'https://www.mubawab.ma/',
  'https://www.sarouty.ma/',
  'https://www.agenz.ma/',
  'https://www.yakeey.com/',
  'https://www.selektimmo.com/',
  'https://www.marocadres.com/',
  'https://www.annuairemaroc.net/',
  'https://www.annuaire-des-entreprises.fr/',
  'https://www.pages-annuaire.net/',
  'https://www.annuaire-pro.fr/',
  'https://www.123-annuaire.fr/',
  'https://www.annuaire-francais.fr/',
  'https://www.tout-maroc.com/',
  'https://www.maroc-guide.com/',
  'https://www.casablanca-city.com/',
  'https://www.mohammedia.ma/',
  'https://www.bladi.net/',
  'https://www.yabiladi.com/',
  'https://www.hespress.com/',
  'https://www.lematin.ma/',
  'https://www.medias24.com/',
  // Open Web Directories & Search Engines
  'https://www.exactseek.com/',
  'https://www.jayde.com/',
  'https://www.somuch.com/',
  'https://www.allthewebsites.org/',
  'https://www.directorycritic.com/',
  'https://www.freewebsubmission.com/',
  'https://www.submitexpress.com/',
  'https://www.addme.com/',
  'https://www.scrubtheweb.com/',
  'https://www.whatuseek.com/',
  'https://www.sonicrun.com/',
  'https://www.pegasusdirectory.com/',
  'https://www.alivedirectory.com/',
  'https://www.avivadirectory.com/',
  'https://www.joeant.com/',
  'https://www.skaffe.com/',
  'https://www.gimpsy.com/',
  'https://www.abilogic.com/',
  'https://www.submissionwebdirectory.com/',
  'https://www.directoryfire.com/',
  'https://www.freeprwebdirectory.com/',
  'https://www.highrankdirectory.com/',
  'https://www.bedirectory.com/',
  'https://www.synergy-directory.com/',
  'https://www.linkdir.biz/'
];

async function probeAll() {
  const batchSize = 15;
  const open = [];
  for (let i = 0; i < candidates.length; i += batchSize) {
    const batch = candidates.slice(i, i + batchSize);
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
        } else {
          console.log(`[SKIP ${res.status}] ${url} | captcha:${hasCaptcha}`);
        }
      } catch (e) {
        // silent timeout/err
      }
    }));
  }
  console.log(`\n=== TOTAL OPEN 200 (NO CAPTCHA ON LANDING): ${open.length} ===`);
  console.log(open.join('\n'));
}

probeAll();
