const db = require("aa-sqlite")

async function crearBaseSiNoExiste() {
    // abrir base, si no existe el archivo/base lo crea
    await db.open("./.data/futbol.db");
    //await db.open(process.env.base);
  
    let existe = false;
    let res = null;
  
    res = await db.get(
        "SELECT count(*) as cantidad FROM sqlite_schema WHERE type = 'table' and name= 'equipos'",
        []
      );

    if (res.cantidad > 0) {
        existe = true;
    }

    // Tabla Equipos
    if (!existe) {
        await db.run(
            "CREATE TABLE equipos (id_equipo INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, pais TEXT, fundacion DATE, titulos INTEGER, presidente INTEGER references presidentes(id_presidente), estadio INTEGER references estadios(id_estadio))"
        );
        await db.run(
          `insert into equipos values 
          (null, 'River Plate', 'Argentina', '1901-05-25', 48, 1, 1),
          (null, 'Boca Juniors', 'Argentina', '1905-04-03', 70, 2, 2),
          (null, 'Racing Club', 'Argentina', '1903-03-25', 18, 3, 3),
          (null, 'Independiente', 'Argentina', '1905-01-04', 16, 4, 4),
          (null, 'San Lorenzo', 'Argentina', '1908-04-01', 15, 5, 5),
          (null, 'Velez Sarsfield', 'Argentina', '1910-01-01', 10, 6, 6),
          (null, 'Estudiantes', 'Argentina', '1905-01-04', 6, 7, 7),
          (null, 'Talleres', 'Argentina', '1913-01-01', 0, 8, 8),
          (null,'Belgrano', 'Argentina', '1905-01-04', 0, 9, 9),
          (null, 'Godoy Cruz', 'Argentina', '1905-01-04', 0, 10, 10),
          (null, 'Rosario Central', 'Argentina', '1905-01-04', 4, 11, 11)`
          );

        }
    
    // Tabla Estadios

    existe  = false;
    res = await db.get(
        "SELECT count(*) as cantidad FROM sqlite_schema WHERE type = 'table' and name= 'estadios'",
        []
      );

    if (res.cantidad > 0) {
        existe = true;
    }
    if (!existe) {
        await db.run(
            "CREATE TABLE estadios (id_estadio INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, capacidad INTEGER, fecha_inauguracion DATE)"
        );  
        await db.run(
            `insert into estadios values
            (null, 'Monumental', 70000, '1938-05-25'),
            (null, 'Bombonera', 49000, '1940-05-25'),
            (null, 'Cilindro', 51000, '1950-05-25'),
            (null, 'Libertadores de America', 50000, '1960-05-25'),
            (null, 'Nuevo Gasometro', 45000, '1970-05-25'),
            (null, 'Jose Amalfitani', 45000, '1980-05-25'),
            (null, 'Ciudad de La Plata', 45000, '1990-05-25'),
            (null, 'Mario Alberto Kempes', 45000, '2000-05-25'),
            (null, 'Julio Cesar Villagra', 30500, '1982-06-02'),
            (null, 'Malvinas Argentinas', 45000, '1982-06-02'),
            (null, 'Gigante de Arroyito', 45000, '1982-06-02')`
            );
    }

    // Tabla Presidentes

    existe  = false;
    res = await db.get(
        "SELECT count(*) as cantidad FROM sqlite_schema WHERE type = 'table' and name= 'presidentes'",
        []
      );

    if (res.cantidad > 0) {
        existe = true;
    }

    if (!existe) {
        await db.run(
            "CREATE TABLE presidentes (id_presidente INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, fecha_nacimiento DATE, nacionalidad TEXT, fecha_inicio_gestion DATE)"
        );
        await db.run(
            `insert into presidentes values
            (null, 'Rodolfo D''Onofrio', '1940-05-25', 'Argentina', '2013-12-01'),
            (null, 'Jorge Amor Ameal', '1940-05-25', 'Argentina', '2019-12-01'),
            (null, 'Victor Blanco', '1940-05-25', 'Argentina', '2013-12-01'),
            (null, 'Hugo Moyano', '1940-05-25', 'Argentina', '2014-12-01'),
            (null, 'Matias Lammens', '1940-05-25', 'Argentina', '2012-12-01'),
            (null, 'Sergio Rapisarda', '1940-05-25', 'Argentina', '2011-12-01'),
            (null, 'Juan Sebastian Veron', '1940-05-25', 'Argentina', '2014-12-01'),
            (null, 'Andres Fassi', '1940-05-25', 'Argentina', '2013-12-01'),
            (null, 'Luis Fabian Artime', '1940-05-25', 'Argentina', '2017-12-01'),
            (null, 'Jose Mansur', '1940-05-25', 'Argentina', '2011-12-01'),
            (null, 'Ricardo Carloni', '1940-05-25', 'Argentina', '2013-12-01')`
            );
    }

    // Tabla Jugadores

    existe  = false;
    res = await db.get(
        "SELECT count(*) as cantidad FROM sqlite_schema WHERE type = 'table' and name= 'jugadores'",
        []
      );

    if (res.cantidad > 0) {
        existe = true;
    }

    if (!existe) {
        await db.run(
            "CREATE TABLE jugadores (id_jugador INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, apellido TEXT, fecha_nacimiento DATE, nacionalidad TEXT, dorsal INTEGER, equipo INTEGER references equipos(id_equipo))"
            
        );
        await db.run(
            `insert into jugadores values
            (null, 'Franco', 'Armani', '1986-10-16', 'Argentina', 1, 1),
            (null, 'Esteban', 'Andrada', '1991-03-26', 'Argentina', 2, 2),
            (null, 'Gabriel', 'Arias', '1987-09-17', 'Chile', 3, 3),
            (null, 'Martin', 'Campaña', '1989-05-29', 'Uruguay', 4, 4),
            (null, 'Agustin', 'Marchesin', '1988-03-16', 'Argentina', 5, 5),
            (null, 'Juan', 'Musso', '1994-05-06', 'Argentina', 6, 6),
            (null, 'Nicolas', 'Oroz', '1994-05-06', 'Argentina', 7, 7),
            (null, 'Gonzalo', 'Montiel', '1997-01-01', 'Argentina', 8, 8),
            (null, 'Renzo', 'Saravia', '1993-01-16', 'Argentina', 9, 9),
            (null, 'German', 'Pezzella', '1991-08-27', 'Argentina', 10, 10),
            (null, 'Nicolas', 'Otamendi', '1988-02-12', 'Argentina', 11, 11),
            (null, 'Walter', 'Kannemann', '1991-03-14', 'Argentina', 12, 1),
            (null, 'Leonardo', 'Balerdi', '1999-01-26', 'Argentina', 13, 2),
            (null, 'Nicolas', 'Tagliafico', '1992-08-31', 'Argentina', 14, 3),
            (null, 'Marcos', 'Acuña', '1991-10-28', 'Argentina', 15, 4),
            (null, 'Giovanni', 'Lo Celso', '1996-04-09', 'Argentina', 16, 5),
            (null, 'Leandro', 'Paredes', '1994-06-29', 'Argentina', 17, 6),
            (null, 'Guido', 'Rodriguez', '1994-04-12', 'Argentina', 18, 7),
            (null, 'Roberto', 'Pereyra', '1991-01-07', 'Argentina', 19, 8),
            (null, 'Rodrigo', 'De Paul', '1994-05-24', 'Argentina', 20, 9),
            (null, 'Angel', 'Di Maria', '1988-02-14', 'Argentina', 21, 10),
            (null, 'Matias', 'Zaracho', '1998-03-10', 'Argentina', 22, 11),
            (null, 'Nicolás', 'Dominguez', '1998-06-02', 'Argentina', 23, 1),
            (null, 'Lucas', 'Ocampos', '1994-07-11', 'Argentina', 24, 2),
            (null, 'Paulo', 'Dybala', '1993-11-15', 'Argentina', 25, 3),
            (null, 'Lionel', 'Messi', '1987-06-24', 'Argentina', 26, 4),
            (null, 'Lautaro', 'Martinez', '1997-08-22', 'Argentina', 27, 5),
            (null, 'Sergio', 'Aguero', '1988-06-02', 'Argentina', 28, 6),
            (null, 'Nicolas', 'Gonzalez', '1998-04-06', 'Argentina', 29, 7),
            (null, 'Lucas', 'Alario', '1992-10-08', 'Argentina', 30, 8),
            (null, 'Gonzalo', 'Higuain', '1987-12-10', 'Argentina', 31, 9),
            (null, 'Paulo', 'Dybala', '1993-11-15', 'Argentina', 32, 10),
            (null, 'Sebastian', 'Driussi', '1996-02-09', 'Argentina', 33, 11),
            (null, 'Mauro', 'Icardi', '1993-02-19', 'Argentina', 34, 1),
            (null, 'Cristian', 'Pavon', '1996-01-21', 'Argentina', 35, 2),
            (null, 'Ramon', 'Abila', '1989-10-14', 'Argentina', 36, 3),
            (null, 'Matias', 'Suarez', '1988-05-09', 'Argentina', 37, 4),
            (null, 'Rodrigo', 'Garro', '1994-01-01', 'Argentina', 38, 5),
            (null, 'Diego', 'Valoyes', '1993-01-01', 'Colombia', 39, 6),
            (null, 'Mateo', 'Retegui', '1999-01-01', 'Argentina', 41, 7),
            (null, 'Joaquin', 'Blazquez', '1999-01-01', 'Argentina', 42, 8),
            (null, 'Agustin', 'Obando', '1999-01-01', 'Argentina', 11, 9),
            (null, 'Alexis', 'Mac Allister', '1998-12-24', 'Argentina', 12, 10),
            (null, 'Emanuel', 'Reynoso', '1995-09-01', 'Argentina', 13, 11),
            (null, 'Agustin', 'Almendra', '2000-02-11', 'Argentina', 14, 1),
            (null, 'Nahuel', 'Molina', '1998-01-01', 'Argentina', 15, 2),
            (null, 'Leonardo', 'Jara', '1991-05-20', 'Argentina', 16, 3),
            (null, 'Julio', 'Buffarini', '1988-08-18', 'Argentina', 17, 4),
            (null, 'Carlos', 'Izquierdoz', '1989-03-26', 'Argentina', 18, 5),
            (null, 'Lisandro', 'Lopez', '1989-09-01', 'Argentina', 19, 6),
            (null, 'Junior', 'Alonso', '1993-02-09', 'Paraguay', 1, 7),
            (null, 'Frank', 'Fabra', '1991-02-22', 'Colombia', 4, 8),
            (null, 'Emmanuel', 'Mas', '1989-01-15', 'Argentina', 5, 9),
            (null, 'Gastón', 'Ávila', '1999-01-01', 'Argentina', 6, 10),
            (null, 'Carlos', 'Tevez', '1984-02-05', 'Argentina', 7, 11)`

        );    
    };
    // Cerrar Base de Datos
    db.close();
  };

crearBaseSiNoExiste();

module.exports = crearBaseSiNoExiste;


      


          





    

