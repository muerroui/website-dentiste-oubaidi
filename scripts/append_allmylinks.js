const fs = require('fs');

const line = 'allmylinks.com,https://allmylinks.com/mimosasmile,Authority Profile / Web 2.0,live_published,"Published verified bio profile on AllMyLinks (DA 85) with complete Dr. Younes Oubaidi Kenitra NAP and backlink to https://mimosasmile.ma/"\n';
fs.appendFileSync('google-business/nap-directories-tracker.csv', line);
console.log('Appended allmylinks.com');
