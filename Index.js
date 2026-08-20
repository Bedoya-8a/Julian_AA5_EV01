// Importamos Express (nuestra carretera)
const express = require('express');
const app = express();
app.use(express.json()); // Para leer datos en formato JSON

// Aquí guardaremos los usuarios registrados (como una libreta)
let usuarios = [];

// Servicio de registro
app.post('/registro', (req, res) => {
  const { usuario, contrasena } = req.body;
  usuarios.push({ usuario, contrasena }); // Guardamos en la libreta
  res.send('Usuario registrado con éxito');
});

// Servicio de inicio de sesión
app.post('/login', (req, res) => {
  const { usuario, contrasena } = req.body;
  const encontrado = usuarios.find(u => u.usuario === usuario && u.contrasena === contrasena);
  
  if (encontrado) {
    res.send('Autenticación satisfactoria');
  } else {
    res.status(401).send('Error en la autenticación');
  }
});

// Encendemos el servidor en el puerto 3000
app.listen(3000, () => {
  console.log('Servidor funcionando en http://localhost:3000');
});
