const fs = require('fs');

let csv = fs.readFileSync('google-business/nap-directories-tracker.csv', 'utf8');

const toAdd = [
  {
    dir: 'anotepad.com',
    url: 'https://anotepad.com/note/read/f5m9gkjx',
    cat: 'Authority Profile / Web 2.0',
    status: 'live_published',
    notes: 'Published HTTP 200 public note at https://anotepad.com/note/read/f5m9gkjx with full NAP, specialties and clickable backlink to https://mimosasmile.ma/'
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
