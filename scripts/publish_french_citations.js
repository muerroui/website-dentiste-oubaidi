process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');
const path = require('path');

const OUT_JSON = 'C:\\Users\\ERROUISSI\\.gemini\\antigravity\\brain\\09b7b210-a8d1-4095-b5df-b656893f7775\\scratch\\french_citations.json';
const PAD_SLUG = 'mimosasmile-kenitra';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

const NAP_TEXT = [
  '# Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra',
  '',
  'Clinique dentaire moderne dirigée par le Dr. Younes Oubaidi, Chirurgien-Dentiste au centre de Kénitra (Maroc).',
  '',
  '## Coordonnées Officielles (NAP)',
  '- Établissement : Mimosa Smile - Clinique Dentaire Dr. Oubaidi',
  '- Praticien : Dr. Younes Oubaidi',
  '- Adresse : 23 Avenue Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, Maroc',
  '- Téléphone Fixe : +212 530 59 48 00 (05 30 59 48 00)',
  '- Mobile / WhatsApp / Urgences : +212 675 47 72 37 (06 75 47 72 37)',
  '- Email Contact : contact@mimosasmile.ma',
  '- Site Web Officiel : https://mimosasmile.ma/',
  '',
  '## Spécialités & Soins Dentaires',
  '- Implantologie dentaire et réhabilitation prothétique',
  '- Orthodontie invisible par aligneurs transparents',
  '- Facettes dentaires céramiques & esthétique du sourire',
  '- Soins conservateurs, parodontologie et urgences dentaires à Kénitra'
].join('\n');

async function mapLimit(items, limit, fn) {
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

async function publishEtherpad(host) {
  const padUrl = `https://${host}/p/${PAD_SLUG}`;
  const importUrl = `${padUrl}/import`;
  const exportUrl = `${padUrl}/export/txt`;

  try {
    const form = new FormData();
    form.append('file', new Blob([NAP_TEXT], { type: 'text/plain' }), 'mimosa-smile-kenitra.txt');

    const postRes = await fetch(importUrl, {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(8000)
    });

    const verifyRes = await fetch(exportUrl, {
      method: 'GET',
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(8000)
    });
    const text = await verifyRes.text();

    if (verifyRes.status === 200 && text.includes('Mimosa Smile') && text.includes('mimosasmile.ma')) {
      console.log(`[PASS] ${host} (import HTTP ${postRes.status}, export HTTP 200 verified) -> ${padUrl}`);
      return {
        dir: host,
        url: padUrl,
        category: 'Authority Profile / Web 2.0',
        status: 'live_published',
        notes: `Citation publique Etherpad CHATONS vérifiée HTTP 200 (/export/txt relu) avec NAP complet du Dr. Younes Oubaidi et lien https://mimosasmile.ma/`
      };
    }
    console.log(`[FAIL] ${host} (import ${postRes.status}, export ${verifyRes.status}, hasNAP=${text.includes('Mimosa Smile') && text.includes('mimosasmile.ma')})`);
  } catch (e) {
    console.log(`[ERR]  ${host}: ${e.message}`);
  }
  return null;
}

function getCookies(res) {
  if (typeof res.headers.getSetCookie === 'function') {
    return res.headers.getSetCookie().map(c => c.split(';')[0]).join('; ');
  }
  const single = res.headers.get('set-cookie');
  return single ? single.split(',').map(c => c.split(';')[0]).join('; ') : '';
}

async function publishBpaSt() {
  const host = 'bpa.st';
  try {
    const getRes = await fetch('https://bpa.st/', {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(8000)
    });
    const html = await getRes.text();
    if (/recaptcha|hcaptcha|turnstile|cf-challenge/i.test(html)) {
      console.log('[SKIP] bpa.st has CAPTCHA');
      return null;
    }
    const cookie = getCookies(getRes);
    const csrfMatch = html.match(/name=["']csrf[^"']*["'][^>]*value=["']([^"']+)["']/i)
      || html.match(/value=["']([^"']+)["'][^>]*name=["']csrf[^"']*["']/i);

    const form = new URLSearchParams();
    if (csrfMatch) {
      const nameMatch = html.match(/name=["'](csrf[^"']*)["']/i);
      if (nameMatch) form.append(nameMatch[1], csrfMatch[1]);
    }
    form.append('raw', NAP_TEXT);
    form.append('lexer', 'markdown');
    form.append('expiry', '1month');

    const postRes = await fetch('https://bpa.st/', {
      method: 'POST',
      body: form,
      headers: {
        'User-Agent': UA,
        'Referer': 'https://bpa.st/',
        ...(cookie ? { 'Cookie': cookie } : {})
      },
      redirect: 'manual',
      signal: AbortSignal.timeout(8000)
    });

    const loc = postRes.headers.get('location');
    let finalUrl = loc ? (loc.startsWith('http') ? loc : `https://bpa.st${loc}`) : postRes.url;
    if (!finalUrl || finalUrl === 'https://bpa.st/') {
      const bodyTxt = await postRes.text();
      const linkMatch = bodyTxt.match(/https:\/\/bpa\.st\/[A-Za-z0-9+_-]+/);
      if (linkMatch) finalUrl = linkMatch[0];
    }

    if (finalUrl && finalUrl !== 'https://bpa.st/' && !finalUrl.includes('error')) {
      const vRes = await fetch(finalUrl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
      const vHtml = await vRes.text();
      if (vRes.status === 200 && vHtml.includes('Mimosa Smile') && vHtml.includes('mimosasmile.ma')) {
        console.log(`[PASS] bpa.st -> ${finalUrl}`);
        return {
          dir: host,
          url: finalUrl,
          category: 'Authority Profile / Web 2.0',
          status: 'live_published',
          notes: 'Published HTTP 200 Markdown citation on bpa.st with complete Dr. Younes Oubaidi Kenitra NAP and backlink'
        };
      }
    }
    console.log(`[FAIL] bpa.st post=${postRes.status} loc=${loc}`);
  } catch (e) {
    console.log(`[ERR]  bpa.st: ${e.message}`);
  }
  return null;
}

async function publishPasteXinu() {
  const host = 'paste.xinu.at';
  try {
    const getRes = await fetch('https://paste.xinu.at/', {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(8000)
    });
    const html = await getRes.text();
    if (/recaptcha|hcaptcha|turnstile|cf-challenge/i.test(html)) {
      console.log('[SKIP] paste.xinu.at has CAPTCHA');
      return null;
    }

    const form = new FormData();
    form.append('file', new Blob([NAP_TEXT], { type: 'text/plain' }), 'mimosa-smile-kenitra.txt');
    const postRes = await fetch('https://paste.xinu.at/file/do_upload', {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': UA, 'Referer': 'https://paste.xinu.at/' },
      redirect: 'manual',
      signal: AbortSignal.timeout(8000)
    });

    const loc = postRes.headers.get('location');
    const txt = await postRes.text();
    let finalUrl = loc ? (loc.startsWith('http') ? loc : `https://paste.xinu.at${loc}`) : '';
    if (!finalUrl) {
      const m = txt.match(/https:\/\/paste\.xinu\.at\/[A-Za-z0-9_-]+/);
      if (m) finalUrl = m[0];
    }
    if (!finalUrl && txt.trim().startsWith('http')) finalUrl = txt.trim();

    if (finalUrl) {
      const vRes = await fetch(finalUrl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
      const vTxt = await vRes.text();
      if (vRes.status === 200 && vTxt.includes('Mimosa Smile') && vTxt.includes('mimosasmile.ma')) {
        console.log(`[PASS] paste.xinu.at -> ${finalUrl}`);
        return {
          dir: host,
          url: finalUrl,
          category: 'Authority Profile / Web 2.0',
          status: 'live_published',
          notes: 'Published HTTP 200 citation on paste.xinu.at with complete Dr. Younes Oubaidi Kenitra NAP and backlink'
        };
      }
    }
    console.log(`[FAIL] paste.xinu.at post=${postRes.status} loc=${loc} body=${txt.slice(0, 120).replace(/\s+/g, ' ')}`);
  } catch (e) {
    console.log(`[ERR]  paste.xinu.at: ${e.message}`);
  }
  return null;
}

async function publishOpenSuse() {
  const host = 'paste.opensuse.org';
  try {
    const getRes = await fetch('https://paste.opensuse.org/', {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(8000)
    });
    const html = await getRes.text();
    if (/recaptcha|hcaptcha|turnstile|cf-challenge/i.test(html)) {
      console.log('[SKIP] paste.opensuse.org has CAPTCHA');
      return null;
    }
    const cookie = getCookies(getRes);
    const tokenMatch = html.match(/name=["']authenticity_token["'][^>]*value=["']([^"']+)["']/i)
      || html.match(/content=["']([^"']+)["'][^>]*name=["']csrf-token["']/i);
    if (!tokenMatch) {
      console.log('[FAIL] paste.opensuse.org no csrf token found (likely custom UI/auth)');
      return null;
    }
    const form = new URLSearchParams();
    form.append('authenticity_token', tokenMatch[1]);
    form.append('paste[title]', 'Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra');
    form.append('paste[syntax]', 'markdown');
    form.append('paste[ttl]', '0');
    form.append('paste[text]', NAP_TEXT);

    const postRes = await fetch('https://paste.opensuse.org/pastes', {
      method: 'POST',
      body: form,
      headers: {
        'User-Agent': UA,
        'Referer': 'https://paste.opensuse.org/',
        ...(cookie ? { 'Cookie': cookie } : {})
      },
      redirect: 'manual',
      signal: AbortSignal.timeout(8000)
    });
    const loc = postRes.headers.get('location');
    if (loc) {
      const finalUrl = loc.startsWith('http') ? loc : `https://paste.opensuse.org${loc}`;
      const vRes = await fetch(finalUrl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
      const vTxt = await vRes.text();
      if (vRes.status === 200 && vTxt.includes('Mimosa Smile') && vTxt.includes('mimosasmile.ma')) {
        console.log(`[PASS] paste.opensuse.org -> ${finalUrl}`);
        return {
          dir: host,
          url: finalUrl,
          category: 'Authority Profile / Web 2.0',
          status: 'live_published',
          notes: 'Published HTTP 200 citation on openSUSE Paste with complete Dr. Younes Oubaidi Kenitra NAP and backlink'
        };
      }
    }
    console.log(`[FAIL] paste.opensuse.org post=${postRes.status} loc=${loc}`);
  } catch (e) {
    console.log(`[ERR]  paste.opensuse.org: ${e.message}`);
  }
  return null;
}

async function main() {
  const etherpads = [
    'pad.lqdn.fr',
    'pad.chapril.org',
    'pad.hadoly.fr',
    'pad.kaz.bzh',
    'pad.colibris-outilslibres.org',
    'pad.infini.fr',
    'pad.picasoft.net',
    'pad.ilico.org',
    'pad.cemea.org',
    'pad.ouvaton.coop',
    'pad.retzo.net',
    'pad.sans-nuage.fr',
    'pad.fdn.fr',
    'pad.evolix.org'
  ];

  const padResults = await mapLimit(etherpads, 5, publishEtherpad);
  const pasteResults = await mapLimit([publishBpaSt, publishPasteXinu, publishOpenSuse], 3, fn => fn());

  const verified = [...padResults, ...pasteResults].filter(Boolean);
  fs.writeFileSync(OUT_JSON, JSON.stringify(verified, null, 2), 'utf8');
  console.log(`\nSaved ${verified.length} strictly verified live citations to ${OUT_JSON}`);
}

main();
