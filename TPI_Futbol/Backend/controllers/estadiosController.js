const express = require('express');
const router = express.Router();
const db = require('../bases-orm/sequelize-init');
const { Op, ValidationError } = require("sequelize");
/*
// Metodo GET para obtener todos los estadios
router.get('/api/estadios', async function (req, res, next) {
    let data = await db.estadios.findAll({
        attributes: ['id_estadio', 'nombre', 'capacidad', 'fecha_inauguracion'],
    });
    res.json(data);
});
*/

router.get("/api/estadios", async function (req, res) {
    // consulta de estadios con filtros y paginacion
  
    let where = {};
    if (req.query.nombre != undefined && req.query.nombre !== "") {
      where.nombre = {
        [Op.like]: "%" + req.query.nombre + "%",
      };
    }

    let items = await db.estadios.findAndCountAll({
      attributes: [
        "id_estadio",
        "nombre",
        "capacidad",
        "fecha_inauguracion",
      ],
      order: [["id_estadio", "ASC"]],
      where,
    });
  
    res.json(items.rows);
  });


// Metodo GET para obtener un estadio por id
router.get('/api/estadios/:id', async function (req, res, next) {
    let data = await db.estadios.findAll({
        attributes: ['id_estadio', 'nombre', 'capacidad', 'fecha_inauguracion'],
        where: { id_estadio: req.params.id },
    });
    if (data.length > 0) res.json(data[0]);
    else res.status(404).json('No se encontro el estadio');
});

// Metodo POST para crear un estadio
router.post('/api/estadios', async function (req, res) {
    try {
        let data = await db.estadios.create({
            nombre: req.body.nombre,
            capacidad: req.body.capacidad,
            fecha_inauguracion: req.body.fecha_inauguracion,
        });
        res.status(200).json(data.dataValues); // devolvemos el resgistro agregado
    }
    catch (err) {
        if (err instanceof ValidationError) {
            // devolvemos si existe algun error
            let messages = '';
            err.errors.forEach(error => messages += (x.path ?? 'campo') + ": " + x.message +'\n');
            res.status(400).json(messages);
        } else {
            throw err;
        }
    }
});

// Metodo PUT para actualizar un estadio
router.put('/api/estadios/:id', async function (req, res) {
    try {
        let data = await db.estadios.findOne({
            attributes: ['id_estadio', 'nombre', 'capacidad', 'fecha_inauguracion'],
            where: { id_estadio: req.params.id },
        });
        if (!data) {
            res.status(404).json({message: 'No se encontro el estadio'});
            return;
        }
        data.nombre = req.body.nombre;
        data.capacidad = req.body.capacidad;
        data.fecha_inauguracion = req.body.fecha_inauguracion;
        await data.save();
        res.status(200).json(data.dataValues); // devolvemos el resgistro actualizado
    }
    catch (err) {
        if (err instanceof ValidationError) {
            // devolvemos si existe algun error
            let messages = '';
            err.errors.forEach((x) => messages += x.path + ": " + x.message +'\n');
            res.status(400).json(messages);
        } else {
            // Para los errores desconocidos
            throw err;
        }
    }
});

// Metodo DELETE para eliminar un estadio
router.delete('/api/estadios/:id', async function (req, res) {
    try {
        // Eliminar el estadio de la base de datos
        let data = await db.estadios.destroy({
            where: { id_estadio: req.params.id },
        });
        res.status(200).json({message: 'Estadio eliminado'});
    } catch (error) {
        res.status(500).json({error: 'Error al eliminar el estadio'});
    }
});


module.exports = router;