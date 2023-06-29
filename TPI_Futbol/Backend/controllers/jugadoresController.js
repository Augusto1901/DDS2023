const express = require('express');
const router = express.Router();
const db = require('../bases-orm/sequelize-init');
const { Op, ValidationError } = require("sequelize");


// Metodo GET para obtener jugador por ID
router.get('/api/jugadores/:id', async function (req, res, next) {
    let data = await db.jugadores.findAll({
        attributes: ['id_jugador', 'nombre', 'apellido', 'fecha_nacimiento', 'nacionalidad', 'dorsal', 'equipo'],
        where: { id_jugador: req.params.id },
    });
    if (data.length > 0) res.json(data[0]);
    else res.status(404).json('No se encontro el jugador');
});



router.get("/api/jugadores", async function (req, res) {
    // consulta de jugadores con filtros y paginacion
  
    let where = {};
    if (req.query.nombre != undefined && req.query.nombre !== "") {
      where.nombre = {
        [Op.like]: "%" + req.query.nombre + "%",
      };
    }

    let items = await db.jugadores.findAndCountAll({
      attributes: [
        "id_jugador",
        "nombre",
        "apellido",
        "fecha_nacimiento",
        "nacionalidad",
        "dorsal",
        "equipo",
      ],
      order: [["id_jugador", "ASC"]],
      where,
    });
  
    res.json(items.rows);
  });
  

// Metodo POST para crear un jugador
router.post('/api/jugadores/', async (req, res) => {
    try {
        let data = await db.jugadores.create({
            nombre: req.body.nombre,
            apellido: req.body.apellido,
            fecha_nacimiento: req.body.fecha_nacimiento,
            nacionalidad: req.body.nacionalidad,
            dorsal: req.body.dorsal,
            equipo: req.body.equipo,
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
            res.status(500).send('Error al crear el jugador');
        }
    }  
});

// Metodo PUT para actualizar un jugador
router.put('/api/jugadores/:id', async (req, res) => {
    try {
        let data = await db.jugadores.findOne({
            attributes: [
                'id_jugador', 
                'nombre', 
                'apellido', 
                'fecha_nacimiento', 
                'nacionalidad', 
                'dorsal', 
                'equipo'
            ],
            where: { id_jugador: req.params.id },
        }); 

        if (!data) {
            res.status(404).send('No se encontro el jugador');
            return;
        }
        data.nombre = req.body.nombre;
        data.apellido = req.body.apellido;
        data.fecha_nacimiento = req.body.fecha_nacimiento;
        data.nacionalidad = req.body.nacionalidad;
        data.dorsal = req.body.dorsal;
        data.equipo = req.body.equipo;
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

// Metodo DELETE para eliminar un jugador
router.delete('/api/jugadores/:id', async (req, res) => {

    try {
        // Eliminar el jugador de la base de datos
        let data = await db.jugadores.destroy({
            where: { id_jugador: req.params.id },
        });

        res.status(200).send('Jugador eliminado');
    } catch (error) {
        res.status(500).json({error: 'Error al eliminar el jugador'});
    }
});


module.exports = router;
