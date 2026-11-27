const fs = require('fs');
let content = fs.readFileSync('google-business/nap-directories-tracker.csv', 'utf8');

// Ensure paste.debian.net ends with newline
const needle = '\"Published HTTP 200 Markdown citation on Debian Pastezone (DA 92) with complete Dr. Younes Oubaidi Kenitra NAP and backlink\"';
const splitPos = content.indexOf(needle);

if (splitPos !== -1) {
  const before = content.substring(0, splitPos + needle.length);
  const afterLines = [
    'lit.link,https://lit.link/mimosasmile,Authority Profile / Web 2.0,live_published,"Published HTTP 200 public bio profile with complete Dr. Younes Oubaidi Kenitra NAP and backlink to https://mimosasmile.ma/"',
    'campsite.bio,https://campsite.bio/,Authority Profile / Web 2.0,skipped_captcha,"Invisible reCAPTCHA blocks account creation POST request with HTTP 400"',
    'direct.me,https://direct.me/mimosasmile,Authority Profile / Web 2.0,skipped_paid_only,"Requires mandatory paid subscription to make profile live"'
  ];
  fs.writeFileSync('google-business/nap-directories-tracker.csv', before + '\n' + afterLines.join('\n') + '\n');
  console.log('Successfully cleaned and standardized tracker CSV');
} else {
  console.log('Needle not found');
}
