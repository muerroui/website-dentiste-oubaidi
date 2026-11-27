process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

async function inspectForms() {
  const vRes = await fetch('https://viesearch.com/submit', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  const vHtml = await vRes.text();
  fs.writeFileSync('scratch/viesearch_form.html', vHtml, 'utf8');

  const lRes = await fetch('https://www.linkcentre.com/submit/', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  const lHtml = await lRes.text();
  fs.writeFileSync('scratch/linkcentre_form.html', lHtml, 'utf8');

  console.log('Saved both forms to scratch/');
}

inspectForms();
