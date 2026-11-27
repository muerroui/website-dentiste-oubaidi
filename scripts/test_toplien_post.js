process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

async function testToplienPost() {
  const form = new URLSearchParams();
  form.append('url', 'https://errouissi.ma/');

  const res = await fetch('https://www.toplien.fr/membres/proposer_site.html', {
    method: 'POST',
    body: form,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      'Referer': 'https://www.toplien.fr/submit_site.html'
    }
  });

  console.log('Status:', res.status, 'URL:', res.url);
  const html = await res.text();
  fs.writeFileSync('scratch/toplien_step2.html', html, 'utf8');
  console.log('Saved scratch/toplien_step2.html');

  const forms = html.match(/<form[\s\S]*?<\/form>/gi) || [];
  forms.forEach((f, idx) => {
    console.log(`Form #${idx}:`, f.substring(0, 200));
    const inputs = f.match(/<(input|select|textarea)[^>]+name=["']?([^"'>\s]+)[^>]*>/gi) || [];
    inputs.forEach(i => console.log('  ', i));
  });
}

testToplienPost();
