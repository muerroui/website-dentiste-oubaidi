process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function testViesearch() {
  try {
    const res = await fetch('https://viesearch.com/submit', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    });
    console.log('viesearch submit status:', res.status);
    const html = await res.text();
    console.log('viesearch has captcha:', html.includes('captcha') || html.includes('recaptcha'));
  } catch (e) {
    console.log('viesearch err:', e.message);
  }
}

async function testLinkcentre() {
  try {
    const res = await fetch('https://www.linkcentre.com/submit/', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    });
    console.log('linkcentre submit status:', res.status);
    const html = await res.text();
    console.log('linkcentre has captcha:', html.includes('captcha') || html.includes('recaptcha'));
  } catch (e) {
    console.log('linkcentre err:', e.message);
  }
}

async function main() {
  await testViesearch();
  await testLinkcentre();
}

main();
