const fs = require('fs');

let csv = fs.readFileSync('google-business/nap-directories-tracker.csv', 'utf8');

const toAdd = [
  {
    dir: 'telegra.ph',
    url: 'https://telegra.ph/Mimosa-Smile---Clinique-Dentaire-Dr-Oubaidi-K%C3%A9nitra-11-24',
    cat: 'Authority Profile / Web 2.0',
    status: 'live_published',
    notes: 'Published HTTP 200 public article with full NAP, specialties and clickable backlink to https://mimosasmile.ma/'
  },
  {
    dir: 'rentry.co',
    url: 'https://rentry.co/mimosasmile',
    cat: 'Authority Profile / Web 2.0',
    status: 'live_published',
    notes: 'Published HTTP 200 permanent Markdown citation page with full NAP, hours and clickable link to https://mimosasmile.ma/'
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
