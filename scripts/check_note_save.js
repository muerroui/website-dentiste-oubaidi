const fs = require('fs');
const js = fs.readFileSync('scratch/site.min.js', 'utf8');

const idx = js.indexOf('"/note/save"');
if (idx !== -1) {
  console.log('Snippet around /note/save:');
  console.log(js.substring(idx - 300, idx + 400));
}
