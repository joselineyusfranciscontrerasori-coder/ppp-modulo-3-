const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;
const archivo = 'prueba-reportes.txt';

app.use(express.json());

function leerDatos() {
  if (!fs.existsSync(archivo)) return [];
  const contenido = fs.readFileSync(archivo, 'utf8');
  return contenido ? JSON.parse(contenido) : [];
}

function guardarDatos(datos) {
  fs.writeFileSync(archivo, JSON.stringify(datos, null, 2));
}

app.get('/datos', (req, res) => {
  const datos = leerDatos();
  res.json(datos);
});

app.post('/datos', (req, res) => {
  const datos = leerDatos();
  datos.push(req.body);
  guardarDatos(datos);
  res.status(201).json({ mensaje: 'Dato guardado', dato: req.body });
});

app.listen(port, () => {
  console.log(`Servidor ejecutandose en puerto ${port}`);
});
