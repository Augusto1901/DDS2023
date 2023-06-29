const express = require("express");
const cors = require("cors");

// creamos el servidor
const app = express();
require("./bases-orm/sqlite-init");

// configurar el servidor para que entienda json
app.use(express.json()); // para poder leer json en el body

// Configuracion de CORS
/*app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});
*/
app.use(cors());

// controlar ruta
app.get("/", (req, res) => {
  res.send("Backend inicial API");
});

const  jugadoresControllerRouter = require('./controllers/jugadoresController');
app.use(jugadoresControllerRouter);

const  presidentesControllerRouter = require('./controllers/presidentesController');
app.use(presidentesControllerRouter);

const  equiposControllerRouter = require('./controllers/equiposController');
app.use(equiposControllerRouter);

const estadiosControllerRouter = require('./controllers/estadiosController');
app.use(estadiosControllerRouter);

// levantar servidor
if (!module.parent) {   // para que no levante el servidor cuando se ejecutan los tests
    const port = process.env.PORT || 4000;   // si no esta definido el puerto, usa el 3000
  app.locals.fechaInicio = new Date();
  app.listen(port, () => {
    console.log(`sitio escuchando en el puerto ${port}`);
  });
}

module.exports = app; // para poder testearlo