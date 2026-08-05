const http = require('http');

http.get('http://127.0.0.1:3005/escenario', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const escenarios = JSON.parse(data);
    console.log(escenarios.map(e => ({ id: e.id, nombre: e.nombre })));
  });
}).on('error', err => console.log('Error: ', err.message));
