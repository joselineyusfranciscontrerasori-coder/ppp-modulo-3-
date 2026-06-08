const http = require('http');

const datos = {
  "nombre": "Maria",
  "mensaje": "Hola comunidad"
};

const opciones = {
  hostname: 'localhost',
  port: 3000,
  path: '/registro',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': JSON.stringify(datos).length
  }
};

const req = http.request(opciones, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('Respuesta del servidor:', data);
  });
});

req.on('error', (e) => {
  console.error(`Problema con la petición: ${e.message}`);
});

req.write(JSON.stringify(datos));
req.end();
