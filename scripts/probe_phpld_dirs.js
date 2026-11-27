process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const phpldUrls = [
  'https://www.prolinkdirectory.com/submit.php',
  'https://www.marketingwebdirectory.com/submit.php',
  'https://www.pegasusdirectory.com/submit.php',
  'https://www.submission4u.com/submit.php',
  'https://www.bedirectory.com/submit.php',
  'https://www.linkdir.biz/submit.php',
  'https://www.synergy-directory.com/submit.php',
  'https://www.directoryfire.com/submit.php',
  'https://www.freeprwebdirectory.com/submit.php',
  'https://www.highrankdirectory.com/submit.php',
  'https://www.submissionwebdirectory.com/submit.php'
];

async function probePhpLd() {
  for (const u of phpldUrls) {
    try {
      const res = await fetch(u, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
      });
      console.log(u, res.status);
      const text = await res.text();
      const hasFree = text.toLowerCase().includes('free') || text.toLowerCase().includes('regular link');
      const hasRecaptcha = text.includes('recaptcha') || text.includes('g-recaptcha');
      const hasCaptcha = text.includes('captcha') || text.includes('security_code') || text.includes('securimage');
      console.log(`  -> hasFree: ${hasFree}, recaptcha: ${hasRecaptcha}, anyCaptcha: ${hasCaptcha}`);
    } catch (e) {
      console.log(u, 'ERR:', e.message);
    }
  }
}

probePhpLd();
