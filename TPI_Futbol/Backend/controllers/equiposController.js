const express = require('express');
const router = express.Router();
const db = require('../bases-orm/sequelize-init');
const { Op, ValidationError } = require("sequelize");

/*
// Metodo GET para obtener todos los equipos
router.get('/api/equipos', async function (req, res, next) {
    let data = await db.equipos.findAll({
        attributes: ['id_equipo', 'nombre', 'fundacion', 'pais', 'titulos', 'presidente', 'estadio'],
    });
    res.json(data);
});
*/


router.get("/api/equipos", async function (req, res) {
    // consulta de equipos con filtros y paginacion
  
    let where = {};
    if (req.query.nombre != undefined && req.query.nombre !== "") {
      where.nombre = {
        [Op.like]: "%" + req.query.nombre + "%",
      };
    }

    let items = await db.equipos.findAndCountAll({
      attributes: [
        "id_equipo",
        "nombre",
        "fundacion",
        "pais",
        "titulos",
        "presidente",
        "estadio",
      ],
      order: [["id_equipo", "ASC"]],
      where,
    });
  
    res.json(items.rows);
  });


// Metodo GET para obtener un equipo por id
router.get('/api/equipos/:id', async function (req, res, next) {
    let data = await db.equipos.findAll({
        attributes: ['id_equipo', 'nombre', 'fundacion', 'pais', 'titulos', 'presidente', 'estadio'],
        where: { id_equipo: req.params.id },
    });
    if (data.length > 0) res.json(data[0]);
    else res.status(404).json('No se encontro el equipo');
});

// Metodo POST para crear un equipo
router.post('/api/equipos', async (req, res) => {
    try {
        let data = await db.equipos.create({
            nombre: req.body.nombre,
            fundacion: req.body.fundacion,
            pais: req.body.pais,
            titulos: req.body.titulos,
            presidente: req.body.presidente,
            estadio: req.body.estadio,
        });
        res.status(200).json(data.dataValues);
    } catch (error) {
        if (error instanceof ValidationError) {
            let messages = '';
            error.errors.forEach(err => {
                messages += err.message + '\n';
            });
            res.status(400).send(messages);
        } else {
            res.status(500).json({error: 'Error al crear el equipo'});
        }
    }
});

// Metodo PUT para actualizar un equipo
router.put('/api/equipos/:id', async (req, res) => {
    try {
        let data = await db.equipos.findOne({
            attributes: ['id_equipo', 
            'nombre', 
            'fundacion', 
            'pais', 
            'titulos', 
            'presidente', 
            'estadio'
        ],
            where: { id_equipo: req.params.id },
        });
        
        if (!data) {
            res.status(404).send('No se encontro el equipo');
            return;
        }
        data.nombre = req.body.nombre;
        data.fundacion = req.body.fundacion;
        data.pais = req.body.pais;
        data.titulos = req.body.titulos;
        data.presidente = req.body.presidente;
        data.estadio = req.body.estadio;
        await data.save();
        
        res.sendStatus(200);
    } catch (error) {
        if (error instanceof ValidationError) {
            let messages = '';
            error.errors.forEach(err => {
                messages += err.message + '\n';
            });
            res.status(400).send(messages);
        } else {
            throw error;
        }
    }
});

// Metodo DELETE para eliminar un equipo
router.delete('/api/equipos/:id', async (req, res) => {
    try{
        // Eliminar equipo de la base de datos
        let data = await db.equipos.destroy({
            where: { id_equipo: req.params.id },
        });
        res.status(200).send('Equipo eliminado');
    } catch (error) {
        res.status(500).json({error: 'Error al eliminar el equipo'});

    }
});


module.exports = router;
