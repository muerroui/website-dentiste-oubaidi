process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const wave11 = [
  // More High-DA Profiles, Tech, Social, Portfolio, Docs, Audio, Video
  'https://www.codecademy.com/',
  'https://www.freecodecamp.org/',
  'https://exercism.org/',
  'https://www.hackerrank.com/',
  'https://leetcode.com/',
  'https://www.codewars.com/',
  'https://www.sololearn.com/',
  'https://www.coursera.org/',
  'https://www.udemy.com/',
  'https://www.edx.org/',
  'https://www.academia.edu/',
  'https://www.researchgate.net/',
  'https://orcid.org/',
  'https://www.zotero.org/',
  'https://www.mendeley.com/',
  'https://www.figshare.com/',
  'https://zenodo.org/',
  'https://osf.io/',
  'https://www.instructables.com/',
  'https://www.hackster.io/',
  'https://www.thingiverse.com/',
  'https://cults3d.com/',
  'https://sketchfab.com/',
  'https://www.artstation.com/',
  'https://www.behance.net/',
  'https://www.houzz.com/',
  'https://www.houzz.fr/',
  'https://www.homify.fr/',
  'https://www.homify.ma/',
  'https://www.archiexpo.fr/',
  'https://www.pages-annuaire.fr/',
  'https://www.118712.fr/',
  'https://www.linternaute.com/',
  'https://www.journaldunet.com/',
  'https://www.commentcamarche.net/',
  'https://www.droit-finances.commentcamarche.com/',
  'https://www.village-justice.com/',
  'https://www.juristique.org/',
  'https://www.actu-juridique.fr/',
  'https://www.dalloz-actualite.fr/',
  'https://www.lexbase.fr/',
  'https://www.lepetitjuriste.fr/',
  'https://www.mon-avocat.fr/',
  'https://www.avocats-france.fr/',
  'https://www.jurisprudence.ma/',
  'https://www.maroclaw.com/',
  'https://www.jurismaroc.com/'
];

async function probe() {
  const open = [];
  const batchSize = 15;
  for (let i = 0; i < wave11.length; i += batchSize) {
    const batch = wave11.slice(i, i + batchSize);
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
  console.log(`\n=== WAVE 11 OPEN 200: ${open.length} ===`);
}

probe();
