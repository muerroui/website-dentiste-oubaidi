const fs = require('fs');

const line = 'heylink.me,https://heylink.me/,Authority Profile / Web 2.0,skipped_captcha,"Signup form protected by mandatory Cloudflare Turnstile challenge"\n';
fs.appendFileSync('google-business/nap-directories-tracker.csv', line);
console.log('Appended heylink.me');
