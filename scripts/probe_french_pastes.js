process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

const napContent = `# Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra

**Clinique Dentaire d'Excellence à Kénitra, Maroc**
- **Établissement** : Mimosa Smile - Clinique Dentaire Dr. Oubaidi
- **Praticien** : Dr. Younes Oubaidi (Chirurgien-Dentiste)
- **Adresse** : 23 Avenue Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, Maroc
- **Téléphone Cabinet** : +212 530 59 48 00
- **Téléphone Mobile / Urgences** : +212 675 47 72 37
- **Email** : contact@mimosasmile.ma
- **Site Web Officiel** : https://mimosasmile.ma/

## Soins & Spécialités Dentaires :
1. **Implantologie Dentaire** : Pose d'implants de haute précision, greffes osseuses et réhabilitation prothétique.
2. **Orthodontie Moderne** : Aligneurs invisibles et orthodontie de l'enfant et de l'adulte.
3. **Dentisterie Esthétique** : Facettes dentaires céramiques, blanchiment dentaire professionnel et éclaircissement.
4. **Soins Conservateurs & Parodontologie** : Traitement des caries, dévitalisation et soins des gencives.
5. **Urgences Dentaires à Kénitra** : Prise en charge rapide de la douleur dentaire.`;

async function testFrenchPastes() {
  const hosts = [
    'https://paste.chapril.org',
    'https://paste.hostux.net',
    'https://paste.tetaneutral.net',
    'https://paste.crans.org',
    'https://paste.fdn.fr',
    'https://paste.aquilenet.fr',
    'https://paste.evolix.org'
  ];

  for (const h of hosts) {
    try {
      const res = await fetch(h, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      console.log(h, res.status);
      const text = await res.text();
      const isPrivateBin = text.includes('PrivateBin');
      const isStikked = text.includes('Stikked');
      const isZeroBin = text.includes('zerobin');
      console.log(`  -> type: PrivateBin=${isPrivateBin}, Stikked=${isStikked}, ZeroBin=${isZeroBin}`);
    } catch (e) {
      console.log(h, 'err:', e.message);
    }
  }
}

testFrenchPastes();
