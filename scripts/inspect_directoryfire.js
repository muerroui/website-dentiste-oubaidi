process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function inspectDirFire() {
  const res = await fetch('https://www.directoryfire.com/submit.php', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
  });
  const html = await res.text();
  console.log('HTML length:', html.length);
  // find form inputs
  const inputMatches = html.match(/<input[^>]+>/gi) || [];
  console.log('Inputs found:');
  inputMatches.forEach(i => console.log(' ', i));
  const selectMatches = html.match(/<select[^>]+>/gi) || [];
  console.log('Selects found:');
  selectMatches.forEach(s => console.log(' ', s));
}

inspectDirFire();
