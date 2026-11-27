const fs = require('fs');

const v = fs.readFileSync('scratch/viesearch_form.html', 'utf8');
console.log('--- VIESEARCH FORMS ---');
const vForms = v.match(/<form[\s\S]*?<\/form>/gi) || [];
vForms.forEach((f, idx) => {
  console.log(`Form #${idx}:`, f.substring(0, 150));
  const inputs = f.match(/<(input|select|textarea)[^>]+name=["']?([^"'>\s]+)[^>]*>/gi) || [];
  inputs.forEach(i => console.log('  ', i));
});

const l = fs.readFileSync('scratch/linkcentre_form.html', 'utf8');
console.log('\n--- LINKCENTRE FORMS ---');
const lForms = l.match(/<form[\s\S]*?<\/form>/gi) || [];
lForms.forEach((f, idx) => {
  console.log(`Form #${idx}:`, f.substring(0, 150));
  const inputs = f.match(/<(input|select|textarea)[^>]+name=["']?([^"'>\s]+)[^>]*>/gi) || [];
  inputs.forEach(i => console.log('  ', i));
});
