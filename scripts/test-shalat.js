const https = require('https');

const data = JSON.stringify({
  provinsi: 'Jawa Barat',
  kabkota: 'Kota Bogor'
});

const options = {
  hostname: 'equran.id',
  port: 443,
  path: '/api/v2/shalat/jadwal',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  let body = '';
  res.on('data', (d) => body += d);
  res.on('end', () => console.log(body));
});

req.on('error', (e) => console.error(e));
req.write(data);
req.end();
