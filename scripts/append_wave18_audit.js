const fs = require('fs');

const lines = [
  'annuaire-site.com,https://annuaire-site.com/,Annuaire Francophone,skipped_paid_only,"Requires mandatory 25 to 54 EUR fee via go.inscription-annuaire.fr, no free option"',
  'super-annuaire.com,https://www.super-annuaire.com/,Annuaire Francophone,skipped_unavailable,"Redirects to hotels-corsica.net, domain defunct as web directory"',
  'francetop.net,https://www.francetop.net/,Annuaire Francophone,skipped_unavailable,"Repurposed into Quebec blog, no public submission form"',
  'annuaire-referencement.com,https://www.annuaire-referencement.com/,Annuaire Francophone,skipped_unavailable,"Repurposed into SEO blog, no directory submission form"',
  'annuaire-generaliste.net,https://annuaire-generaliste.net/,Annuaire Francophone,skipped_unavailable,"Repurposed into editorial magazine, no submission form"'
].join('\n') + '\n';

fs.appendFileSync('google-business/nap-directories-tracker.csv', lines);
console.log('Appended wave 18 audit to tracker CSV');
