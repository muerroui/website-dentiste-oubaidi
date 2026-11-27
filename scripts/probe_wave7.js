process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const wave7Candidates = [
  // Legal / Lawyer / Professional / Moroccan / Global directories
  'https://www.hg.org/',
  'https://www.justia.com/',
  'https://www.findlaw.com/',
  'https://www.martindale.com/',
  'https://www.lawyers.com/',
  'https://www.legal500.com/',
  'https://www.chambers.com/',
  'https://www.avvo.com/',
  'https://www.legavox.fr/',
  'https://www.village-justice.com/',
  'https://www.doctrine.fr/',
  'https://www.alexia.fr/',
  'https://www.justifit.fr/',
  'https://www.juritravail.com/',
  'https://www.conseil-national.avocat.fr/',
  'https://www.barreaudecasablanca.ma/',
  'https://www.juris.ma/',
  'https://www.mahakim.ma/',
  'https://www.adala.justice.gov.ma/',
  'https://www.maroc-droit.com/',
  'https://www.droit-marocain.com/',
  // High DA profiles & Web 2.0
  'https://linktr.ee/',
  'https://about.me/',
  'https://carrd.co/',
  'https://beacons.ai/',
  'https://solo.to/',
  'https://campsite.bio/',
  'https://c8ke.com/',
  'https://bento.me/',
  'https://read.cv/',
  'https://medium.com/',
  'https://hubpages.com/',
  'https://issuu.com/',
  'https://scribd.com/',
  'https://slideshare.net/',
  'https://behance.net/',
  'https://dribbble.com/',
  'https://about.gitlab.com/',
  'https://bitbucket.org/',
  'https://sourceforge.net/'
];

async function probe() {
  const batchSize = 10;
  for (let i = 0; i < wave7Candidates.length; i += batchSize) {
    const batch = wave7Candidates.slice(i, i + batchSize);
    await Promise.all(batch.map(async (url) => {
      try {
        const res = await fetch(url, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          signal: AbortSignal.timeout(5000)
        });
        const text = await res.text();
        const hasCaptcha = /recaptcha|turnstile|hcaptcha|altcha|cloudflare|cf-challenge/i.test(text);
        const hasSignup = /sign up|register|inscription|créer|create|join|get started/i.test(text);
        console.log(`[${res.status}] ${url} | signup:${hasSignup} | captcha:${hasCaptcha}`);
      } catch (e) {
        console.log(`[ERR] ${url} | ${e.message}`);
      }
    }));
  }
}

probe();
