const request = require('supertest');
const app = require('../index');

const jugadorAlta = {
    id_jugador: 1,
    nombre: 'Juan',
    apellido: 'Perez',
    fecha_nacimiento: '1990-01-01',
    nacionalidad: 'Argentina',
    dorsal: 10,
    equipo: 1
};

const jugadorModificacion = {
    id_jugador: 1,
    nombre: 'Juan',
    apellido: 'Perez',
    fecha_nacimiento: '1990-01-01',
    nacionalidad: 'Argentina',
    dorsal: 10,
    equipo: 1
};




// Test para obtener todos los jugadores
describe('GET /api/jugadores', () => {
    it("Debería devolver todos los jugadores", async () => {
        const res = await request(app).get('/api/jugadores');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBe(true);
        res.body.forEach(jugador => {
            expect(jugador).toEqual(
                expect.objectContaining({
                    id_jugador: expect.any(Number),
                    nombre: expect.any(String),
                    apellido: expect.any(String),
                    fecha_nacimiento: expect.any(String),
                    nacionalidad: expect.any(String),
                    dorsal: expect.any(Number),
                    equipo: expect.any(Number)
                })
            );
        });
    });
});


// Test para obtener un jugador por id
describe('GET /api/jugadores/:id', () => {
    it ("Deberia devolver un jugador con ID 42", async () => {
        const res = await request(app).get('/api/jugadores/42');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
            expect.objectContaining({
                id_jugador: expect.any(Number),
                nombre: expect.any(String),
                apellido: expect.any(String),
                fecha_nacimiento: expect.any(String),
                nacionalidad: expect.any(String),
                dorsal: expect.any(Number),
                equipo: expect.any(Number)
            })
        );
    });
});


// Test para POST
describe('POST /api/jugadores', () => {
    it ("Deberia devolver el jugador que acabo de crear", async () => {
        const res = await request(app).post('/api/jugadores').send(jugadorAlta);
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
            expect.objectContaining({
                id_jugador: expect.any(Number),
                nombre: expect.any(String),
                apellido: expect.any(String),
                fecha_nacimiento: expect.any(String),
                nacionalidad: expect.any(String),
                dorsal: expect.any(Number),
                equipo: expect.any(Number)
            })
        );
    });
});


// Test para PUT
describe('PUT /api/jugadores/:id', () => {
    it ("Deberia devolver el jugador que acabo de actualizar", async () => {
        const res = await request(app).put('/api/jugadores/1').send(jugadorModificacion);
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
            expect.objectContaining({
                id_jugador: expect.any(Number),
                nombre: expect.any(String),
                apellido: expect.any(String),
                fecha_nacimiento: expect.any(String),
                nacionalidad: expect.any(String),
                dorsal: expect.any(Number),
                equipo: expect.any(Number)
            })
        );
    });
});


// Test para DELETE
describe('DELETE /api/jugadores/:id', () => {
    it ("Deberia devolver el jugador que acabo de eliminar", async () => {
    const res = await request(app).delete('/api/jugadores/1');
    expect(res.statusCode).toEqual(200);
    });
});
