const http = require('http');

const patches = [
  {
    id: 'c1bd8a01-a519-42d0-8e47-f1ba80bd7521',
    imagenUrl: 'https://images.unsplash.com/photo-1574629810360-7efbb92f4426?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '6191b0c8-87db-4c45-9280-70a64b1e1aef',
    imagenUrl: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80'
  }
];

function patchMatch(match) {
  const data = JSON.stringify({ imagenUrl: match.imagenUrl });
  const req = http.request({
    hostname: '127.0.0.1',
    port: 3005,
    path: `/evento/${match.id}`,
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data)
    }
  }, (res) => {
    console.log(`STATUS: ${res.statusCode} for ${match.id}`);
  });

  req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
  });

  req.write(data);
  req.end();
}

patches.forEach(p => patchMatch(p));
