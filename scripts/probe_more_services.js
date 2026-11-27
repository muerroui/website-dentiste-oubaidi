process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

const napContent = `# Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra

**Établissement** : Mimosa Smile - Clinique Dentaire Dr. Oubaidi
**Chirurgien-Dentiste** : Dr. Younes Oubaidi
**Adresse** : 23 Avenue Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, Maroc
**Téléphone Standard** : +212 530 59 48 00
**Mobile / Urgences** : +212 675 47 72 37
**Site Web Officiel** : https://mimosasmile.ma/

Clinique dentaire moderne à Kénitra proposant des soins complets : implantologie, orthodontie par aligneurs invisibles, esthétique du sourire, facettes dentaires, parodontologie et blanchiment dentaire.`;

async function testMore() {
  // 1. GitHub Gist unauthenticated test
  try {
    const res = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: {
        'User-Agent': 'MimosaSmileCitationBot/1.0',
        'Accept': 'application/vnd.github+json'
      },
      body: JSON.stringify({
        description: 'Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra',
        public: true,
        files: {
          'mimosa-smile-kenitra.md': {
            content: napContent
          }
        }
      })
    });
    console.log('GitHub Gist status:', res.status);
    const json = await res.json();
    if (res.status === 201 && json.html_url) {
      console.log('GitHub Gist SUCCESS:', json.html_url);
    } else {
      console.log('GitHub Gist message:', json.message);
    }
  } catch (err) {
    console.log('GitHub Gist err:', err.message);
  }

  // 2. bpaste.net test
  try {
    const form = new URLSearchParams();
    form.append('code', napContent);
    form.append('lexer', 'markdown');
    form.append('expires', 'never');
    const res = await fetch('https://bpaste.net', {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': 'Mozilla/5.0' },
      redirect: 'manual'
    });
    console.log('bpaste status:', res.status, 'location:', res.headers.get('location'));
  } catch (err) {
    console.log('bpaste err:', err.message);
  }

  // 3. paste.ee public API
  try {
    const res = await fetch('https://api.paste.ee/v1/pastes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0'
      },
      body: JSON.stringify({
        description: 'Mimosa Smile Clinique Dentaire Dr Oubaidi',
        sections: [{
          name: 'mimosa-smile.md',
          syntax: 'markdown',
          contents: napContent
        }]
      })
    });
    console.log('paste.ee status:', res.status);
    const json = await res.json();
    console.log('paste.ee response:', json);
  } catch (err) {
    console.log('paste.ee err:', err.message);
  }

  // 4. pastes.io
  try {
    const form = new URLSearchParams();
    form.append('raw_content', napContent);
    form.append('title', 'Mimosa Smile Clinique Dentaire Kenitra');
    form.append('format', 'markdown');
    const res = await fetch('https://pastes.io/api/v1/create', {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    console.log('pastes.io status:', res.status);
    const text = await res.text();
    console.log('pastes.io response:', text.substring(0, 150));
  } catch (err) {
    console.log('pastes.io err:', err.message);
  }

  // 5. controlc.com
  try {
    const form = new URLSearchParams();
    form.append('input_text', napContent);
    form.append('paste_title', 'Mimosa Smile - Clinique Dentaire Kenitra');
    form.append('code', '0');
    const res = await fetch('https://controlc.com/index.php?act=submit', {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': 'Mozilla/5.0' },
      redirect: 'manual'
    });
    console.log('controlc status:', res.status, 'location:', res.headers.get('location'));
  } catch (err) {
    console.log('controlc err:', err.message);
  }

  // 6. pastebin.fi
  try {
    const form = new URLSearchParams();
    form.append('paste', napContent);
    form.append('title', 'Mimosa Smile Clinique Dentaire');
    const res = await fetch('https://pastebin.fi', {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': 'Mozilla/5.0' },
      redirect: 'manual'
    });
    console.log('pastebin.fi status:', res.status, 'location:', res.headers.get('location'));
  } catch (err) {
    console.log('pastebin.fi err:', err.message);
  }
}

testMore();
