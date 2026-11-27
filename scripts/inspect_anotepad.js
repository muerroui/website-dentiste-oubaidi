process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

async function inspectAnotepad() {
  const res = await fetch('https://anotepad.com/', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  console.log('anotepad status:', res.status);
  const html = await res.text();
  fs.writeFileSync('scratch/anotepad.html', html, 'utf8');
  console.log('Saved scratch/anotepad.html');
  const forms = html.match(/<form[\s\S]*?<\/form>/gi) || [];
  forms.forEach((f, idx) => {
    console.log(`Form #${idx}:`, f.substring(0, 200));
    const inputs = f.match(/<(input|select|textarea)[^>]+name=["']?([^"'>\s]+)[^>]*>/gi) || [];
    inputs.forEach(i => console.log('  ', i));
  });
}

inspectAnotepad();
