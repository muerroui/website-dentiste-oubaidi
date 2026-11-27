process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function testCodepen() {
  const payload = {
    title: 'Mimosa Smile - Clinique Dentaire Dr. Oubaidi Kenitra',
    description: 'Clinique Dentaire d\'excellence a Kenitra. Implantologie, orthodontie invisible, facettes et soins dentaires complets.',
    html: '<h1>Mimosa Smile - Clinique Dentaire Dr. Oubaidi</h1><p>23 Avenue Chakib Arslan, Kenitra 14000, Maroc</p><p>Tel: +212 530 59 48 00 / Urgences: +212 675 47 72 37</p><a href="https://mimosasmile.ma/">Site Officiel Mimosa Smile</a>'
  };
  const form = new URLSearchParams();
  form.append('data', JSON.stringify(payload));
  const res = await fetch('https://codepen.io/pen/define', {
    method: 'POST',
    body: form,
    headers: { 'User-Agent': 'Mozilla/5.0' },
    redirect: 'manual'
  });
  console.log('Codepen status:', res.status, 'Location:', res.headers.get('location'));
}

testCodepen();
