
/*
const require = require('supertest');

const app = require('../index');

const presidenteAlta = {
    nombre: 'Martin',
    apellido: 'Rodriguez',
    fecha_nacimiento: '1990-01-01',
    nacionalidad: 'Argentina',
    equipo: 1
};

const presidenteModificacion = {
    nombre: 'Martin',
    apellido: 'Rodriguez',
    fecha_nacimiento: '1990-01-01',
    nacionalidad: 'Argentina',
    equipo: 1
};

// Test para obtener todos los presidentes
describe('GET /api/presidentes', () => {
    it ("Deberia devolver todos los presidentes", async () => {
        const res = await request(app).get('/api/presidentes');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
            expect.arrayContaining([
              expect.objectContaining({
                id_presidente: expect.any(Number),
                nombre: expect.any(String),
                fecha_nacimiento: expect.any(String),
                nacionalidad: expect.any(String),
                fecha_inicio_gestion: expect.any(String),
              })
            ])
          );          
    });
});          

// Test para obtener un presidente por id
describe('GET /api/presidentes/:id', () => {
    it ("Deberia devolver un presidente", async () => {
        const res = await request(app).get('/api/presidentes/1');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
            expect.objectContaining({
                id_presidente: expect.any(Number),
                nombre: expect.any(String),
                fecha_nacimiento: expect.any(String),
                nacionalidad: expect.any(String),
                fecha_inicio_gestion: expect.any(String),
            })
        );
    });
});

// Test para obtener un presidente por id que no existe
describe('GET /api/presidentes/:id', () => {
    it ("Deberia devolver un error 404", async () => {
        const res = await request(app).get('/api/presidentes/100');
        expect(res.statusCode).toEqual(404);
    });
});

// Test para POST
describe('POST /api/presidentes', () => {
    it ("Deberia devolver el presidente que acabo de crear", async () => {
        const res = await request(app).post('/api/presidentes').send(presidenteAlta);
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
        expect.objectContaining({
            id_presidente: expect.any(Number),
            nombre: expect.any(String),
            fecha_nacimiento: expect.any(String),
            nacionalidad: expect.any(String),
            fecha_inicio_gestion: expect.any(String),
            })
        );
    });
});

// Test para PUT
describe('PUT /api/presidentes/:id', () => {
    it ("Deberia devolver el presidente que acabo de actualizar", async () => {   
    const res = await request(app).put('/api/presidentes/1').send(presidenteModificacion);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(
        expect.objectContaining({
            id_presidente: expect.any(Number),
            nombre: expect.any(String),
            fecha_nacimiento: expect.any(String),
            nacionalidad: expect.any(String),
            fecha_inicio_gestion: expect.any(String),
        })
    );
});
});

// Test para DELETE
describe('DELETE /api/presidentes/:id', () => {
    it ("Deberia devolver el presidente que acabo de eliminar", async () => {
    const res = await request(app).delete('/api/presidentes/2');
    expect(res.statusCode).toEqual(200);
    });
});
*/

const request = require('supertest');
const app = require('../index');

const presidenteAlta = {
    id_presidente: 1,
    nombre: 'Juan',
    fecha_nacimiento: '1990-01-01',
    nacionalidad: 'Argentina',
    fecha_inicio_gestion: '2006-01-01'
};

const presidenteModificacion = {
    id_presidente: 1,
    nombre: 'Juan',
    fecha_nacimiento: '1990-01-01',
    nacionalidad: 'Argentina',
    fecha_inicio_gestion: '2006-01-01'
};




// Test para obtener todos los jugadores
describe('GET /api/presidentes/', () => {
    it("Debería devolver todos los presidentes", async () => {
        const res = await request(app).get('/api/presidentes');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
        res.body.forEach(presidente => {
            expect(presidente).toEqual(
                expect.objectContaining({
                    id_presidente: expect.any(Number),
                    nombre: expect.any(String),
                    fecha_nacimiento: expect.any(String),
                    nacionalidad: expect.any(String),
                    fecha_inicio_gestion: expect.any(String)
                })
            );
        });
    });
});


// Test para obtener un jugador por id
describe('GET /api/presidentes/:id', () => {
    it ("Deberia devolver un presidente con ID 6", async () => {
        const res = await request(app).get('/api/presidentes/42');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
            expect.objectContaining({
                id_presidente: expect.any(Number),
                nombre: expect.any(String),
                fecha_nacimiento: expect.any(String),
                nacionalidad: expect.any(String),
                fecha_inicio_gestion: expect.any(String)
            })
        );
    });
});


// Test para POST
describe('POST /api/presidentes', () => {
    it ("Deberia devolver el presidente que acabo de crear", async () => {
        const res = await request(app).post('/api/presidentes').send(presidenteAlta);
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
            expect.objectContaining({
                id_presidente: expect.any(Number),
                nombre: expect.any(String),
                fecha_nacimiento: expect.any(String),
                nacionalidad: expect.any(String),
                fecha_inicio_gestion: expect.any(String)
            })
        );
    });
});


// Test para PUT
describe('PUT /api/presidentes/:id', () => {
    it ("Deberia devolver el presidente que acabo de actualizar", async () => {
        const res = await request(app).put('/api/presidentes/1').send(presidenteModificacion);
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
            expect.objectContaining({
                id_presidente: expect.any(Number),
                nombre: expect.any(String),
                fecha_nacimiento: expect.any(String),
                nacionalidad: expect.any(String),
                fecha_inicio_gestion: expect.any(String)
            })
        );
    });
});


// Test para DELETE
describe('DELETE /api/presidentes/:id', () => {
    it ("Deberia devolver el presidente que acabo de eliminar", async () => {
    const res = await request(app).delete('/api/presidentes/1');
    expect(res.statusCode).toEqual(200);
    });
});
