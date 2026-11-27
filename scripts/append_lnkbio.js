const fs = require('fs');

const line = 'lnk.bio,https://lnk.bio/mimosasmile,Authority Profile / Web 2.0,live_published,"Published verified public bio profile on Lnk.Bio (DA 80) with complete Dr. Younes Oubaidi Kenitra NAP and backlink to https://mimosasmile.ma/"\n';
fs.appendFileSync('google-business/nap-directories-tracker.csv', line);
console.log('Appended lnk.bio');
