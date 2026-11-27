process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const napContent = `# Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra

Clinique Dentaire d'Excellence à Kénitra, Maroc dirigée par le Dr. Younes Oubaidi.
- Adresse : 23 Avenue Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, Maroc
- Téléphone Standard : +212 530 59 48 00
- Mobile / Urgences : +212 675 47 72 37
- Email : contact@mimosasmile.ma
- Site Web Officiel : https://mimosasmile.ma/
- Spécialités : Implantologie, Orthodontie invisible, Facettes céramiques, Soins dentaires complets.`;

async function testImport() {
  const formData = new FormData();
  formData.append('file', new Blob([napContent], { type: 'text/plain' }), 'import.txt');

  try {
    const res = await fetch('https://yopad.eu/p/mimosasmile-kenitra/import', {
      method: 'POST',
      body: formData,
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    console.log('yopad import status:', res.status);
    const text = await res.text();
    console.log('yopad import text:', text.substring(0, 150));

    // verify export
    const exp = await fetch('https://yopad.eu/p/mimosasmile-kenitra/export/txt');
    console.log('Export status:', exp.status);
    const expText = await exp.text();
    console.log('Export text snippet:', expText.substring(0, 100));
  } catch (e) {
    console.error('Import err:', e.message);
  }
}

testImport();
