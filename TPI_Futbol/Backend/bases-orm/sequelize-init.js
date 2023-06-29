const {Sequelize, DataTypes} = require('sequelize');
const sequelize = new Sequelize('sqlite:'+ './.data/futbol.db');

const jugadores = sequelize.define('jugadores', 
    {
        id_jugador: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre:{
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'El nombre no puede estar vacio'
                },
            len: {
                args: [2, 30],
                msg: 'El nombre debe tener entre 2 y 30 caracteres',
            },
            }
        },
        apellido: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'El apellido no puede estar vacio'
                },
            len: {
                args: [2, 30],
                msg: 'El apellido debe tener entre 2 y 30 caracteres',
            },
            }
        },
        fecha_nacimiento: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'La fecha de nacimiento no puede estar vacia'
                },
            }
        },
        nacionalidad: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'La nacionalidad no puede estar vacia'
                },
            len: {
                args: [5, 30],
                msg: 'La nacionalidad debe tener entre 5 y 30 caracteres',
            },
            }
        },
        dorsal: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'El dorsal no puede estar vacio'
                },
            }
        },
        equipo: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'El equipo no puede estar vacio'
                }
            }
        },
    },
    {
        hooks: {
            beforeValidate: function(jugador, options){
                if (typeof jugador.nombre === 'string'){
                    jugador.nombre = jugador.nombre.trim();
                }
            },
        },     
        timestamps: false,
    } 
);


const equipos = sequelize.define('equipos',
    {
        id_equipo: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'El nombre no puede estar vacio'
                },
            len: {
                args: [3, 30],
                msg: 'El nombre debe tener entre 3 y 30 caracteres',
            },
            }
        },
        fundacion: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'La fecha de fundacion no puede estar vacia'
                },
            }
        },
        pais: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'El pais no puede estar vacio'
                },
            len: {
                args: [5, 30],
                msg: 'El pais debe tener entre 5 y 30 caracteres',
            },
            }
        },
        titulos: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'El numero de titulos no puede estar vacio'
                },
            }
        },
        presidente: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        estadio: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        hooks: {
            beforeValidate: function(equipo, options){
                if (typeof equipo.nombre === 'string'){
                    equipo.nombre = equipo.nombre.trim();
                }
            }
        },
        timestamps: false,
    }
);

const estadios = sequelize.define('estadios',
    {
        id_estadio: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'El nombre no puede estar vacio'
                },
            len: {
                args: [5, 30],
                msg: 'El nombre debe tener entre 5 y 30 caracteres',
            },
            }
        },
        capacidad: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'La capacidad no puede estar vacia'
                },
            }
        },
        fecha_inauguracion: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'La fecha de inauguración no puede estar vacia'
                },
            }
        },
    },
    {
        hooks: {
            beforeValidate: function(estadio, options){
                if (typeof estadio.nombre === 'string'){
                    estadio.nombre = estadio.nombre.trim();
                }
            },
        },
        timestamps: false,
    }
);

const presidentes = sequelize.define('presidentes',
    {
        id_presidente: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'El nombre no puede estar vacio'
                },
            len: {
                args: [5, 30],
                msg: 'El nombre debe tener entre 5 y 30 caracteres',
            },
            }
        },
        fecha_nacimiento: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'La fecha de nacimiento no puede estar vacia'
                },
            }
        },
        nacionalidad: {
            type: DataTypes.STRING,
            allowNull: false, 
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'La nacionalidad no puede estar vacia'
                },
            len: {
                args: [5, 30],
                msg: 'La nacionalidad debe tener entre 5 y 30 caracteres',
            },
            }
        },
        fecha_inicio_gestion: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                notEmpty: {
                    args: true,
                    msg: 'La fecha de inicio de gestion no puede estar vacia'
                },
            }
        },
    },
    {
        hooks: {
            beforeValidate: function(presidente, options){
                if (typeof presidente.nombre === 'string'){
                    presidente.nombre = presidente.nombre.trim();
                }
            }
        },
        timestamps: false,
    }
);


// Exportamos los modelos
module.exports = {
    sequelize,
    jugadores,
    equipos,
    estadios,
    presidentes
};


