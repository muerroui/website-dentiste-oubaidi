process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

const napContent = `# Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra

Clinique Dentaire d'Excellence à Kénitra, Maroc dirigée par le Dr. Younes Oubaidi.
- Adresse : 23 Avenue Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, Maroc
- Téléphone Standard : +212 530 59 48 00
- Mobile / Urgences : +212 675 47 72 37
- Email : contact@mimosasmile.ma
- Site Web Officiel : https://mimosasmile.ma/
- Spécialités : Implantologie, Orthodontie invisible, Facettes céramiques, Soins dentaires complets.`;

async function testPads() {
  const padHosts = [
    'https://pad.riseup.net',
    'https://etherpad.wikimedia.org',
    'https://pad.systemli.org',
    'https://board.net',
    'https://yopad.eu',
    'https://pad.disroot.org'
  ];

  const verified = [];

  for (const host of padHosts) {
    try {
      const padUrl = `${host}/p/mimosasmile-kenitra`;
      // Etherpad allows setting text via API if open, or exporting /p/pad/export/txt
      // Let's test GET
      const res = await fetch(padUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      console.log(host, res.status);
      if (res.status === 200) {
        console.log(`Pad active on ${host}: ${padUrl}`);
      }
    } catch (err) {
      console.log(host, 'err:', err.message);
    }
  }
}

testPads();
