const fs = require('fs');
const line = 'pastebin.fi,https://pastebin.fi/p/28Grgbd,Authority Profile / Web 2.0,live_published,"Published HTTP 200 citation on pastebin.fi with complete Dr. Younes Oubaidi Kenitra NAP and backlink"\n';
fs.appendFileSync('google-business/nap-directories-tracker.csv', line);
console.log('Appended pastebin.fi');
