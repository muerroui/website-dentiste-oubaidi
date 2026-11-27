const fs = require('fs');

const lines = [
  'directoryfire.com,https://directoryfire.com/df/submit?c=173,Web Directory,skipped_paid_only,"Requires mandatory 59 USD fee on step 2, no free option"',
  'jayde.com,https://www.jayde.com/submit.html,B2B Directory,skipped_captcha,"Form protected by Cloudflare Turnstile challenge"',
  'alldir.org,https://www.alldir.org/submit.php,Web Directory,skipped_unavailable,"Domain DNS fails with net::ERR_NAME_NOT_RESOLVED"'
].join('\n') + '\n';

fs.appendFileSync('google-business/nap-directories-tracker.csv', lines);
console.log('Appended directoryfire, jayde, alldir');
