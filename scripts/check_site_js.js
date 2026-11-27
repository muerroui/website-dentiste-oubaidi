process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

async function checkSiteJs() {
  const res = await fetch('https://cdn.anotepad.com/js/site.min.js?v=2611260919');
  const js = await res.text();
  fs.writeFileSync('scratch/site.min.js', js, 'utf8');
  console.log('Downloaded site.min.js, length:', js.length);

  const posts = js.match(/\.ajax\(\{[\s\S]{1,200}?url\s*:\s*["'][^"']+["']/gi) || [];
  console.log('Ajax posts:', posts);
}

checkSiteJs();
