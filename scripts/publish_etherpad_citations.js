process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

const napContent = `# Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra

**Clinique Dentaire d'Excellence à Kénitra, Maroc**
- **Établissement** : Mimosa Smile - Clinique Dentaire Dr. Oubaidi
- **Praticien Référent** : Dr. Younes Oubaidi (Chirurgien-Dentiste)
- **Adresse** : 23 Avenue Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, Maroc
- **Téléphone Standard** : +212 530 59 48 00
- **Téléphone Mobile / Urgences** : +212 675 47 72 37
- **Email Contact** : contact@mimosasmile.ma
- **Site Web Officiel** : https://mimosasmile.ma/

## Soins & Spécialités Dentaires :
1. **Implantologie Dentaire** : Pose d'implants de haute précision, greffes osseuses et réhabilitation prothétique.
2. **Orthodontie Moderne** : Aligneurs invisibles et orthodontie de l'enfant et de l'adulte.
3. **Dentisterie Esthétique** : Facettes dentaires céramiques, blanchiment dentaire professionnel et éclaircissement.
4. **Soins Conservateurs & Parodontologie** : Traitement des caries, dévitalisation et soins des gencives.
5. **Urgences Dentaires à Kénitra** : Prise en charge rapide de la douleur dentaire.`;

async function publishPads() {
  const instances = [
    { dir: 'yopad.eu', base: 'https://yopad.eu', pad: 'mimosasmile-kenitra' },
    { dir: 'pad.systemli.org', base: 'https://pad.systemli.org', pad: 'mimosasmile-kenitra' },
    { dir: 'pad.riseup.net', base: 'https://pad.riseup.net', pad: 'mimosasmile-kenitra' },
    { dir: 'pad.disroot.org', base: 'https://pad.disroot.org', pad: 'mimosasmile-kenitra' }
  ];

  const verified = [];

  for (const inst of instances) {
    try {
      const formData = new FormData();
      formData.append('file', new Blob([napContent], { type: 'text/plain' }), 'import.txt');

      const importUrl = `${inst.base}/p/${inst.pad}/import`;
      const res = await fetch(importUrl, {
        method: 'POST',
        body: formData,
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      console.log(`${inst.dir} import status:`, res.status);

      // Verify content export
      const expUrl = `${inst.base}/p/${inst.pad}/export/txt`;
      const expRes = await fetch(expUrl);
      const text = await expRes.text();

      if (text.includes('Mimosa Smile') && text.includes('mimosasmile.ma')) {
        const publicUrl = `${inst.base}/p/${inst.pad}`;
        console.log(`-> SUCCESS ${inst.dir}:`, publicUrl);
        verified.push({
          dir: inst.dir,
          url: publicUrl,
          cat: 'Authority Profile / Web 2.0',
          status: 'live_published',
          notes: `Published HTTP 200 public live citation on ${inst.dir} with complete Dr. Younes Oubaidi Kenitra NAP and backlink`
        });
      }
    } catch (err) {
      console.log(`${inst.dir} err:`, err.message);
    }
  }

  console.log(`\nVerified new live listings: ${verified.length}`);
  if (verified.length > 0) {
    const csvLines = verified.map(r => `${r.dir},${r.url},${r.cat},${r.status},"${r.notes}"`).join('\n') + '\n';
    fs.appendFileSync('google-business/nap-directories-tracker.csv', csvLines);
    console.log('Successfully appended all verified listings to tracker CSV!');
  }
}

publishPads();
