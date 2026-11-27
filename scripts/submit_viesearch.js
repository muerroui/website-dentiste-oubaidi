process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

async function submitViesearch() {
  const form = new URLSearchParams();
  form.append('url', 'https://errouissi.ma/');
  form.append('title', 'Maître Abderrazak Errouissi – Avocat Mohammedia');
  form.append('description', 'Cabinet d\'avocat à Mohammédia fondé en 1992 par Maître Abderrazak Errouissi, avocat au Barreau de Casablanca et agréé près la Cour de Cassation (+34 ans d\'expérience). Droit immobilier, foncier, successions et fiscalité au Maroc.');
  form.append('category_slug', 'business');
  form.append('email', 'errouissi.abderazzak@gmail.com');

  const res = await fetch('https://viesearch.com/submit', {
    method: 'POST',
    body: form,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      'Referer': 'https://viesearch.com/submit'
    }
  });

  console.log('Status:', res.status, 'URL:', res.url);
  const text = await res.text();
  console.log('Response preview:', text.substring(0, 500));

  if (res.status === 200 || res.status === 302) {
    if (text.includes('success') || text.includes('Thank') || text.includes('submitted') || text.includes('confirmation') || res.url.includes('success')) {
      console.log('SUCCESS SUBMITTING VIESEARCH!');
      return {
        dir: 'viesearch.com',
        url: res.url,
        category: 'International Web Directory',
        status: 'submitted_pending_review',
        notes: 'Soumis avec succès sur VieSearch en catégorie Business avec NAP et lien https://errouissi.ma/'
      };
    }
  }
  return null;
}

async function run() {
  const r = await submitViesearch();
  if (r) {
    fs.writeFileSync('scratch/errouissi_viesearch.json', JSON.stringify([r], null, 2), 'utf8');
    console.log('Saved to scratch/errouissi_viesearch.json');
  }
}

run();
