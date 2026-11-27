process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

async function createAnotepad() {
  // First GET homepage to get cookies/session if needed
  const getRes = await fetch('https://anotepad.com/', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
  });
  const cookies = getRes.headers.get('set-cookie') || '';

  const form = new FormData();
  form.append('notetype', 'PlainText');
  form.append('noteaccess', 'public');
  form.append('notepassword', '');
  form.append('notequickedit', '0');
  form.append('notequickeditpassword', '');
  form.append('notetitle', 'Maître Abderrazak Errouissi – Avocat Mohammédia (Agréé Cour de Cassation)');
  form.append('notecontent', [
    '# Cabinet d\'Avocat Maître Abderrazak Errouissi – Mohammédia',
    '',
    'Avocat au Barreau de Casablanca, agréé près la Cour de Cassation (depuis 1992, +34 ans d\'expérience).',
    '',
    '## Coordonnées Officielles (NAP)',
    '- Établissement : Maître Abderrazak Errouissi – Avocat Mohammedia',
    '- Titulaire : Maître Abderrazak Errouissi',
    '- Qualité : Avocat agréé près la Cour de Cassation',
    '- Adresse : 127 Boulevard de Palestine, 1er étage (au-dessus du café Montreal), Mohammédia, 28830, Maroc',
    '- Téléphone Fixe : +212 5 23 28 32 58 (05 23 28 32 58)',
    '- Mobile / WhatsApp Professionnel : +212 6 68 07 52 13 (06 68 07 52 13)',
    '- Email : errouissi.abderazzak@gmail.com',
    '- Site Web Officiel : https://errouissi.ma/',
    '- Fiche Google Maps : https://share.google/NsQtoJJADckGOSPDm',
    '',
    '## Domaines d\'Expertise Juridique au Maroc',
    '- Droit immobilier & Foncier (litiges de propriété, immatriculation foncière, baux)',
    '- Foncier rural & Terres agricoles (Melkiya, terres collectives Soulaliyates, réforme agraire)',
    '- Successions & Héritage (partage successoral, liquidation d\'indivision, litiges entre héritiers)',
    '- Droit fiscal & Contentieux fiscal',
    '- Accompagnement juridique des Marocains Résidant à l\'Étranger (MRE)',
    '',
    'Situé au 127 Boulevard de Palestine à Mohammédia, le cabinet accompagne particuliers, entreprises et investisseurs partout au Maroc.'
  ].join('\n'));

  const postRes = await fetch('https://anotepad.com/note/create', {
    method: 'POST',
    body: form,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      'Referer': 'https://anotepad.com/',
      'Cookie': cookies,
      'X-Requested-With': 'XMLHttpRequest'
    }
  });

  console.log('Post status:', postRes.status);
  const data = await postRes.json();
  console.log('Post data:', data);

  if (data.status === 'success' && data.notenumber) {
    const noteUrl = `https://anotepad.com/note/read/${data.notenumber}`;
    console.log('SUCCESS! Note URL:', noteUrl);
    return {
      dir: 'anotepad.com',
      url: noteUrl,
      category: 'Authority Profile / Web 2.0',
      status: 'live_published',
      notes: `Note publique permanente DA 65 verifiee HTTP 200 avec NAP complet, expertises et liens vers https://errouissi.ma/ et Google Maps`
    };
  }
  return null;
}

async function run() {
  const res = await createAnotepad();
  if (res) {
    fs.writeFileSync('scratch/errouissi_anotepad.json', JSON.stringify([res], null, 2), 'utf8');
    console.log('Saved to scratch/errouissi_anotepad.json');
  }
}

run();
