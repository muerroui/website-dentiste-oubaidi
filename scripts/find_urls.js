const fs = require('fs');
const js = fs.readFileSync('scratch/site.min.js', 'utf8');

const urls = js.match(/['"]\/(ajax|api|note|save)[^'"]*['"]/gi) || [];
console.log('URLs found in site.min.js:', [...new Set(urls)]);
