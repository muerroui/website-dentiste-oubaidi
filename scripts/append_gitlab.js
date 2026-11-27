const fs = require('fs');

let csv = fs.readFileSync('google-business/nap-directories-tracker.csv', 'utf8');

const toAdd = [
  {
    dir: 'gitlab.com',
    url: 'https://gitlab.com/mimosasmile',
    cat: 'Authority Profile / Web 2.0',
    status: 'live_published',
    notes: 'Public profile verified HTTP 200 at https://gitlab.com/mimosasmile; Full Name, complete NAP bio (Kenitra), phone and link to https://mimosasmile.ma/'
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
