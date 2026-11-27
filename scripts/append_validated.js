const fs = require('fs');

let csv = fs.readFileSync('google-business/nap-directories-tracker.csv', 'utf8');

const toAdd = [
  {
    dir: 'provenexpert.com',
    url: 'https://www.provenexpert.com/mimosa-smile-clinique-dentaire-dr-oubaidi/',
    cat: 'Business Review Directory',
    status: 'live_published',
    notes: 'Public listing live HTTP 200 with complete NAP and website link'
  },
  {
    dir: 'anoox.com',
    url: 'https://www.anoox.com/',
    cat: 'Search Directory',
    status: 'submitted_pending_review',
    notes: 'Free listing submitted and confirmed via Gmail'
  },
  {
    dir: 'sahha.ma',
    url: 'https://sahha.ma/',
    cat: 'Morocco Health Directory',
    status: 'submitted_pending_review',
    notes: 'Free Découverte tier submitted on pro.sahha.ma with complete Dr. Younes Oubaidi Kenitra NAP'
  },
  {
    dir: 'rayi.ma',
    url: 'https://rayi.ma/',
    cat: 'Morocco Local Directory',
    status: 'submitted_pending_review',
    notes: 'Email OTP verified (418093); listing submitted under Services Médicaux Kénitra awaiting review'
  },
  {
    dir: 'marocindex.com',
    url: 'https://marocindex.com/suivi/289be4815d1400a0aba3b1888d4affbbf808d158387146ac',
    cat: 'Morocco Business Directory',
    status: 'submitted_pending_review',
    notes: 'Listing #4 submitted successfully with full NAP and verified tracking URL'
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
    // If it exists, let's update status if needed
    console.log('Already in CSV:', item.dir);
  }
}

fs.writeFileSync('google-business/nap-directories-tracker.csv', csv);
console.log('Done, added count:', addedCount);
