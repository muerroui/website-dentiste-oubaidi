const fs = require('fs');
const html = fs.readFileSync('scratch/anotepad.html', 'utf8');

const lines = html.split('\n');
console.log('Lines 230-245:');
console.log(lines.slice(229, 245).join('\n'));

console.log('Lines 395-405:');
console.log(lines.slice(394, 405).join('\n'));
