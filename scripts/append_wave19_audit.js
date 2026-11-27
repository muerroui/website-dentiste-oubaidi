const fs = require('fs');

const lines = [
  'dev.to,https://dev.to/,Authority Profile / Web 2.0,skipped_captcha,"Signup form protected by mandatory Cloudflare Turnstile widget"',
  'disqus.com,https://disqus.com/,Authority Profile / Web 2.0,skipped_captcha,"Signup form requires solving Google reCAPTCHA"',
  'hashnode.com,https://hashnode.com/,Authority Profile / Web 2.0,skipped_captcha,"Signup form protected by mandatory Cloudflare Turnstile widget"',
  'trello.com,https://trello.com/,Authority Profile / Web 2.0,skipped_captcha,"Atlassian signup blocked by reCAPTCHA Enterprise captchaScoreTooLow"'
].join('\n') + '\n';

fs.appendFileSync('google-business/nap-directories-tracker.csv', lines);
console.log('Appended dev.to, disqus, hashnode, trello as skipped_captcha');
