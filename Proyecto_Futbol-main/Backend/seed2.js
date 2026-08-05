const http = require('http');

const matches = [
  {
    nombre: "LDU Quito vs Macará",
    descripcion: "Liga Pro Serie A 2026 - Fecha 10",
    fecha: "2026-10-15",
    hora: "18:00:00",
    precioBase: 12.0,
    imagenUrl: "https://images.unsplash.com/photo-1518605368461-1ee7e54c78eb",
    escenarioId: "c34da62f-ba41-40fe-98e4-866f6c0abaf1" // Paz Delgado
  },
  {
    nombre: "El Nacional vs Mushuc Runa",
    descripcion: "Liga Pro Serie A 2026 - Fecha 11",
    fecha: "2026-10-18",
    hora: "15:30:00",
    precioBase: 8.5,
    imagenUrl: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9",
    escenarioId: "426d0a2d-7976-4b6b-9863-62734bb2518e" // Atahualpa
  },
  {
    nombre: "Emelec vs Barcelona SC",
    descripcion: "Clásico del Astillero - Liga Pro Serie A 2026",
    fecha: "2026-10-22",
    hora: "19:00:00",
    precioBase: 15.0,
    imagenUrl: "https://images.unsplash.com/photo-1522778119026-d647f0596c20",
    escenarioId: "9e08b161-de5f-4361-8c32-688146708cb3" // Capwell
  }
];

function postMatch(match) {
  const data = JSON.stringify(match);
  const req = http.request({
    hostname: '127.0.0.1',
    port: 3005,
    path: '/evento',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data)
    }
  }, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.on('data', (chunk) => {
      console.log(`BODY: ${chunk}`);
    });
  });

  req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
  });

  req.write(data);
  req.end();
}

matches.forEach(m => postMatch(m));
