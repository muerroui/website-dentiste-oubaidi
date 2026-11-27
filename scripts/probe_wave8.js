process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const wave8Candidates = [
  'https://www.cylex.fr/',
  'https://www.cylex-uk.co.uk/',
  'https://www.yalwa.com/',
  'https://www.infobel.com/fr/morocco',
  'https://www.brownbook.net/',
  'https://www.tupalo.com/',
  'https://www.foursquare.com/',
  'https://www.yelp.fr/',
  'https://www.manta.com/',
  'https://www.dnb.com/',
  'https://www.crunchbase.com/',
  'https://www.f6s.com/',
  'https://www.angel.co/',
  'https://www.about.me/',
  'https://www.flickr.com/',
  'https://www.pinterest.com/',
  'https://www.tumblr.com/',
  'https://www.blogger.com/',
  'https://www.wordpress.com/',
  'https://www.wix.com/',
  'https://www.weebly.com/',
  'https://www.strikingly.com/',
  'https://www.jimdo.com/',
  'https://www.webnode.com/'
];

async function probe() {
  const batchSize = 8;
  for (let i = 0; i < wave8Candidates.length; i += batchSize) {
    const batch = wave8Candidates.slice(i, i + batchSize);
    await Promise.all(batch.map(async (url) => {
      try {
        const res = await fetch(url, {
          headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
          signal: AbortSignal.timeout(8000)
        });
        const text = await res.text();
        const hasCaptcha = /recaptcha|turnstile|hcaptcha|altcha|cloudflare|cf-challenge/i.test(text);
        console.log(`[${res.status}] ${url} | captcha:${hasCaptcha}`);
      } catch (e) {
        console.log(`[ERR] ${url} | ${e.message}`);
      }
    }));
  }
}

probe();
