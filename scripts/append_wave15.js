const fs = require('fs');

let csv = fs.readFileSync('google-business/nap-directories-tracker.csv', 'utf8');

const toAdd = [
  {
    dir: 'snippet.host',
    url: 'https://snippet.host/yfcaxk',
    cat: 'Authority Profile / Web 2.0',
    status: 'live_published',
    notes: 'Published HTTP 200 public snippet (Never expire, public) with complete NAP, specialties and clickable backlink to https://mimosasmile.ma/'
  },
  {
    dir: 'paste.debian.net',
    url: 'https://paste.debian.net/hidden/15648e91',
    cat: 'Authority Profile / Web 2.0',
    status: 'live_published',
    notes: 'Published HTTP 200 Markdown citation on Debian Pastezone (DA 92) with complete Dr. Younes Oubaidi Kenitra NAP and backlink'
  }
];

let addedCount = 0;
for (const item of toAdd) {
  if (!csv.includes(item.dir)) {
    const safeNote = '"' + item.notes.replace(/"/g, '""') + '"';
    const row = `${item.dir},${item.url},${item.cat},${item.status},${safeNote}`;
    csv += '\n' + row;
    addedCount++;
    console.log('Added:', item.dir);
  } else {
    console.log('Already in CSV:', item.dir);
  }
}

fs.writeFileSync('google-business/nap-directories-tracker.csv', csv);
console.log('Done, added count:', addedCount);
