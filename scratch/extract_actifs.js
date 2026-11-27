(async () => {
  const res = await fetch('https://www.annuaires-actifs.fr/liste.php');
  const html = await res.text();
  const urls = [...new Set([...html.matchAll(/href=["'](https?:\/\/[^"']+)["']/gi)].map(m => m[1]))]
    .filter(u => !u.includes('annuaires-actifs.fr') && !u.includes('facebook.com') && !u.includes('twitter.com') && !u.includes('google.com') && !u.includes('youtube.com'));
  console.log('Found URLs:', urls.length);
  for (const u of urls) {
    console.log(u);
  }
})();
