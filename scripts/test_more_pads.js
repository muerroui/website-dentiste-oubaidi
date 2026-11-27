process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const napContent = `# Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra

Clinique Dentaire d'Excellence à Kénitra, Maroc dirigée par le Dr. Younes Oubaidi.
- Adresse : 23 Avenue Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, Maroc
- Téléphone Standard : +212 530 59 48 00
- Mobile / Urgences : +212 675 47 72 37
- Email : contact@mimosasmile.ma
- Site Web Officiel : https://mimosasmile.ma/
- Spécialités : Implantologie, Orthodontie invisible, Facettes céramiques, Soins dentaires complets.`;

async function testMorePads() {
  const instances = [
    'https://pad.lescommuns.org',
    'https://lite.framapad.org',
    'https://etherpad.wikimedia.org',
    'https://pad.degrowth.net',
    'https://pad.coopaname.coop'
  ];

  for (const base of instances) {
    try {
      const formData = new FormData();
      formData.append('file', new Blob([napContent], { type: 'text/plain' }), 'import.txt');

      const res = await fetch(`${base}/p/mimosasmile-kenitra/import`, {
        method: 'POST',
        body: formData,
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      console.log(`${base} status:`, res.status);
      const text = await res.text();
      console.log(`${base} text:`, text.substring(0, 100));

      const exp = await fetch(`${base}/p/mimosasmile-kenitra/export/txt`);
      const expText = await exp.text();
      console.log(`${base} export has Mimosa Smile:`, expText.includes('Mimosa Smile'));
    } catch (e) {
      console.log(`${base} err:`, e.message);
    }
  }
}

testMorePads();
