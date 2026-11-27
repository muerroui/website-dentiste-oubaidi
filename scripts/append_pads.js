const fs = require('fs');

const lines = [
  'yopad.eu,https://yopad.eu/p/mimosasmile-kenitra,Authority Profile / Web 2.0,live_published,"Published HTTP 200 public live citation on yopad.eu with complete Dr. Younes Oubaidi Kenitra NAP and backlink"',
  'pad.systemli.org,https://pad.systemli.org/p/mimosasmile-kenitra,Authority Profile / Web 2.0,live_published,"Published HTTP 200 public live citation on pad.systemli.org with complete Dr. Younes Oubaidi Kenitra NAP and backlink"'
].join('\n') + '\n';

fs.appendFileSync('google-business/nap-directories-tracker.csv', lines);
console.log('Appended yopad.eu and pad.systemli.org');
