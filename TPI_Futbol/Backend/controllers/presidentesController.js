const express = require("express");
const router = express.Router();
const db = require("../bases-orm/sequelize-init");
const { Op, ValidationError } = require("sequelize");

/*
// Metodo GET 
router.get("/api/presidentes", async function (req, res, next) {
    let data = await db.presidentes.findAll({
        attributes: ["id_presidente", "nombre", "fecha_nacimiento", "nacionalidad","fecha_inicio_gestion"],
    });
    res.json(data);
});
*/

router.get("/api/presidentes", async function (req, res) {
  // consulta de presidentes con filtros y paginacion

  let where = {};
  if (req.query.nombre != undefined && req.query.nombre !== "") {
    where.nombre = {
      [Op.like]: "%" + req.query.nombre + "%",
    };
  }

  let items = await db.presidentes.findAndCountAll({
    attributes: [
      "id_presidente",
      "nombre",
      "fecha_nacimiento",
      "nacionalidad",
      "fecha_inicio_gestion",
    ],
    order: [["id_presidente", "ASC"]],
    where,
  });

  res.json(items.rows);
});

// Metodo GET id
router.get("/api/presidentes/:id", async function (req, res, next) {
    let data = await db.presidentes.findAll({
        attributes: ["id_presidente", "nombre", "fecha_nacimiento", "nacionalidad", "fecha_inicio_gestion"],
        where: { id_presidente: req.params.id },
    });
    if (data.length > 0) res.json(data[0]);
    else res.status(404).json({mensaje: "No se encontro el presidente" });
});

// Metodo POST 

router.post("/api/presidentes/", async (req, res) => {
    try {
      let data = await db.presidentes.create({
        nombre: req.body.nombre,
        fecha_nacimiento: req.body.fecha_nacimiento,
        nacionalidad: req.body.nacionalidad,
        fecha_inicio_gestion: req.body.fecha_inicio_gestion,
      });
      res.status(200).json(data.dataValues);
    } catch (err) {
      if (err instanceof ValidationError) {

        let messages = '';
        err.errors.forEach((x) => messages += (x.path ?? 'campo') + ": " + x.message + '\n');
        res.status(400).json({message : messages});
      } else {
        throw err;
      }
    }
  });
  
  // Metodo PUT
  router.put("/api/presidentes/:id", async (req, res) => { 
    try {
      let item = await db.presidentes.findOne({
        attributes: [
            "id_presidente", "nombre", "fecha_nacimiento", "nacionalidad", "fecha_inicio_gestion",
        ],
        where: { id_presidente: req.params.id },
      });
      if (!item) {
        res.status(404).json({ message: "Articulo no encontrado" });
        return;
      }
      item.nombre = req.body.nombre;
      item.fecha_nacimiento = req.body.fecha_nacimiento;
      item.nacionalidad = req.body.nacionalidad;
      item.fecha_inicio_gestion = req.body.fecha_inicio_gestion;
      await item.save();
      res.sendStatus(200);
    } catch (err) {
      if (err instanceof ValidationError) {
        let messages = '';
        err.errors.forEach((x) => messages += x.path + ": " + x.message + '\n');
        res.status(400).json({message : messages});
      } else {
        throw err;
      }
    }
  });
  
  // Metodo DELETE
  router.delete('/api/presidentes/:id', async (req, res) => {
    try {
        let data = await db.presidentes.destroy({
            where: {id_presidente: req.params.id},

        });

        res.status(200).send('Presidente eliminado');  
    }catch (error) {
        res.status(500).json({error: 'Error al eliminar el presidente'})
    }
  });

module.exports = router;

