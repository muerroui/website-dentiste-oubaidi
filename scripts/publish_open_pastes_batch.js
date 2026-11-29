process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const fs = require('fs');

const OUT_JSON = 'C:\\Users\\ERROUISSI\\.gemini\\antigravity\\brain\\09b7b210-a8d1-4095-b5df-b656893f7775\\scratch\\open_pastes_batch.json';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';

const NAP_TEXT = [
  '# Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kénitra',
  '',
  'Clinique dentaire moderne dirigée par le Dr. Younes Oubaidi, Chirurgien-Dentiste à Kénitra (Maroc).',
  '',
  '- Établissement : Mimosa Smile - Clinique Dentaire Dr. Oubaidi',
  '- Praticien : Dr. Younes Oubaidi',
  '- Adresse : 23 Avenue Chakib Arslan, Résidence Khadija Oum Al Mouminine, Bureau 01, Kénitra 14000, Maroc',
  '- Téléphone Fixe : +212 530 59 48 00 (05 30 59 48 00)',
  '- Mobile / WhatsApp / Urgences : +212 787 43 05 42 (07 87 43 05 42)',
  '- Email Contact : contact@mimosasmile.ma',
  '- Site Web Officiel : https://mimosasmile.ma/',
  '',
  'Spécialités : Implantologie dentaire, orthodontie invisible, facettes céramiques, soins conservateurs et urgences dentaires à Kénitra.'
].join('\n');

function getCookies(res) {
  if (typeof res.headers.getSetCookie === 'function') {
    return res.headers.getSetCookie().map(c => c.split(';')[0]).join('; ');
  }
  const single = res.headers.get('set-cookie');
  return single ? single.split(',').map(c => c.split(';')[0]).join('; ') : '';
}

async function verifyGet(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
  const t = await r.text();
  return r.status === 200 && t.includes('Mimosa Smile') && t.includes('mimosasmile.ma');
}

async function tryLodgeIt(host) {
  const base = `https://${host}`;
  try {
    const g = await fetch(base + '/', { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
    const html = await g.text();
    if (/recaptcha|hcaptcha|turnstile|cf-challenge/i.test(html)) {
      console.log(`[SKIP] ${host} CAPTCHA`);
      return null;
    }
    const cookie = getCookies(g);
    const form = new URLSearchParams();
    form.append('code', NAP_TEXT);
    form.append('language', 'text');
    form.append('submit', 'Paste!');
    const p = await fetch(base + '/', {
      method: 'POST',
      body: form,
      headers: {
        'User-Agent': UA,
        'Referer': base + '/',
        ...(cookie ? { 'Cookie': cookie } : {})
      },
      redirect: 'manual',
      signal: AbortSignal.timeout(8000)
    });
    const loc = p.headers.get('location');
    let finalUrl = loc ? (loc.startsWith('http') ? loc : `${base}${loc.startsWith('/') ? '' : '/'}${loc}`) : '';
    if (!finalUrl) {
      const txt = await p.text();
      const m = txt.match(/href=["'](\/show\/[A-Za-z0-9]+)["']/i);
      if (m) finalUrl = `${base}${m[1]}`;
    }
    if (finalUrl && await verifyGet(finalUrl)) {
      console.log(`[PASS] ${host} -> ${finalUrl}`);
      return {
        dir: host,
        url: finalUrl,
        category: 'Authority Profile / Web 2.0',
        status: 'live_published',
        notes: `Citation publique vérifiée HTTP 200 sur ${host} avec NAP complet et lien https://mimosasmile.ma/`
      };
    }
    console.log(`[FAIL] ${host} post=${p.status} loc=${loc}`);
  } catch (e) {
    console.log(`[ERR]  ${host}: ${e.message}`);
  }
  return null;
}

async function tryDpasteDe() {
  const host = 'dpaste.de';
  try {
    const form = new URLSearchParams();
    form.append('content', NAP_TEXT);
    form.append('lexer', 'md');
    form.append('expires', '2592000');
    const p = await fetch('https://dpaste.de/api/', {
      method: 'POST',
      body: form,
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(8000)
    });
    const txt = (await p.text()).replace(/"/g, '').trim();
    if (p.status === 200 && txt.startsWith('https://dpaste.de/')) {
      if (await verifyGet(txt)) {
        console.log(`[PASS] dpaste.de -> ${txt}`);
        return {
          dir: host,
          url: txt,
          category: 'Authority Profile / Web 2.0',
          status: 'live_published',
          notes: 'Citation publique Markdown vérifiée HTTP 200 sur dpaste.de avec NAP complet et lien https://mimosasmile.ma/'
        };
      }
    }
    console.log(`[FAIL] dpaste.de status=${p.status} body=${txt.slice(0, 100)}`);
  } catch (e) {
    console.log(`[ERR]  dpaste.de: ${e.message}`);
  }
  return null;
}

async function tryNekobin() {
  const host = 'nekobin.com';
  try {
    const p = await fetch('https://nekobin.com/api/documents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': UA },
      body: JSON.stringify({ content: NAP_TEXT }),
      signal: AbortSignal.timeout(8000)
    });
    const j = await p.json().catch(() => ({}));
    if (j && j.ok && j.result && j.result.key) {
      const url = `https://nekobin.com/${j.result.key}`;
      const rawUrl = `https://nekobin.com/raw/${j.result.key}`;
      if ((await verifyGet(url)) || (await verifyGet(rawUrl))) {
        console.log(`[PASS] nekobin.com -> ${url}`);
        return {
          dir: host,
          url,
          category: 'Authority Profile / Web 2.0',
          status: 'live_published',
          notes: 'Citation publique vérifiée HTTP 200 sur nekobin.com avec NAP complet et lien https://mimosasmile.ma/'
        };
      }
    }
    console.log(`[FAIL] nekobin.com status=${p.status}`);
  } catch (e) {
    console.log(`[ERR]  nekobin.com: ${e.message}`);
  }
  return null;
}

async function tryMudfish() {
  const host = 'bin.mudfish.net';
  try {
    const g = await fetch('https://bin.mudfish.net/', { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
    const html = await g.text();
    if (/recaptcha|hcaptcha|turnstile|cf-challenge/i.test(html)) {
      console.log('[SKIP] bin.mudfish.net CAPTCHA');
      return null;
    }
    const cookie = getCookies(g);
    const csrf = (html.match(/name=["']csrf[^"']*["'][^>]*value=["']([^"']+)["']/i) || [])[1];
    const form = new URLSearchParams();
    if (csrf) form.append('csrfmiddlewaretoken', csrf);
    form.append('text', NAP_TEXT);
    const p = await fetch('https://bin.mudfish.net/', {
      method: 'POST',
      body: form,
      headers: {
        'User-Agent': UA,
        'Referer': 'https://bin.mudfish.net/',
        ...(cookie ? { 'Cookie': cookie } : {})
      },
      redirect: 'manual',
      signal: AbortSignal.timeout(8000)
    });
    const loc = p.headers.get('location');
    if (loc) {
      const url = loc.startsWith('http') ? loc : `https://bin.mudfish.net${loc}`;
      if (await verifyGet(url)) {
        console.log(`[PASS] bin.mudfish.net -> ${url}`);
        return {
          dir: host,
          url,
          category: 'Authority Profile / Web 2.0',
          status: 'live_published',
          notes: 'Citation publique vérifiée HTTP 200 sur bin.mudfish.net avec NAP complet et lien https://mimosasmile.ma/'
        };
      }
    }
    console.log(`[FAIL] bin.mudfish.net status=${p.status} loc=${loc}`);
  } catch (e) {
    console.log(`[ERR]  bin.mudfish.net: ${e.message}`);
  }
  return null;
}

async function tryWandbox() {
  const host = 'wandbox.org';
  try {
    const code = `/*\n${NAP_TEXT}\n*/\n#include <stdio.h>\nint main(){ puts("Mimosa Smile Kenitra"); return 0; }\n`;
    const p = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'User-Agent': UA },
      body: JSON.stringify({
        compiler: 'gcc-head',
        code,
        save: true
      }),
      signal: AbortSignal.timeout(8000)
    });
    const j = await p.json().catch(() => ({}));
    const url = j.url;
    if (url && await verifyGet(url)) {
      console.log(`[PASS] wandbox.org -> ${url}`);
      return {
        dir: host,
        url,
        category: 'Authority Profile / Web 2.0',
        status: 'live_published',
        notes: 'Citation publique permanente vérifiée HTTP 200 sur wandbox.org avec NAP complet et lien https://mimosasmile.ma/'
      };
    }
    console.log(`[FAIL] wandbox.org status=${p.status} url=${url}`);
  } catch (e) {
    console.log(`[ERR]  wandbox.org: ${e.message}`);
  }
  return null;
}

async function tryPaiza() {
  const host = 'paiza.io';
  try {
    const g = await fetch('https://paiza.io/projects/new', { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(8000) });
    const h = await g.text();
    console.log(`[INFO] paiza.io GET ${g.status} hasCaptcha=${/recaptcha|hcaptcha|turnstile/i.test(h)}`);
  } catch (e) {
    console.log(`[ERR]  paiza.io: ${e.message}`);
  }
  return null;
}

async function main() {
  const results = await Promise.all([
    tryLodgeIt('paste.openstack.org'),
    tryDpasteDe(),
    tryLodgeIt('paste.pound-python.org'),
    tryMudfish(),
    tryNekobin(),
    tryWandbox(),
    tryPaiza()
  ]);
  const verified = results.filter(Boolean);
  fs.writeFileSync(OUT_JSON, JSON.stringify(verified, null, 2), 'utf8');
  console.log(`\nSaved ${verified.length} verified open paste citations to ${OUT_JSON}`);
}

main();
