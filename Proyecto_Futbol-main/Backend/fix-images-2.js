const http = require('http');

// Get all events first
http.get('http://127.0.0.1:3005/evento', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const events = JSON.parse(data);
    
    const validImages = [
      "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1508344928928-7165b67de128?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1574629810360-7efbb92f4426?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&w=800&q=80"
    ];

    events.forEach((ev, idx) => {
      const newImg = validImages[idx % validImages.length];
      const payload = JSON.stringify({ imagenUrl: newImg });
      
      const req = http.request({
        hostname: '127.0.0.1',
        port: 3005,
        path: `/evento/${ev.id}`,
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
      }, (r) => {
        console.log(`Updated ${ev.nombre} with code ${r.statusCode}`);
      });
      req.write(payload);
      req.end();
    });
  });
});
