const request = require('supertest');
const app = require('../index');

const estadioAlta = {
    id_estadio: 20,
    nombre: 'Coloso Marcelo Bielsa',
    capacidad: 40000,
    fecha_inauguracion: '1990-01-01',
}

const estadioModificacion = {
    id_estadio: 20,
    nombre: 'Coloso Marcelo Bielsa',
    capacidad: 40000,
    fecha_inauguracion: '1990-01-01',
}

describe("GET /api/estadios", () => {
    it("Deberia devolver todos los estadios", async () => {
        const res = await request(app).get('/api/estadios');
        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toEqual(
            expect.objectContaining({
                items: expect.arrayContaining([
                    expect.objectContaining({
                        id_estadio: expect.any(Number),
                        nombre: expect.any(String),
                        capacidad: expect.any(Number),
                        fecha_inauguracion: expect.any(String),
                    })
                ])
            })
        );
    });
}
);

// test route/estadios/:id GET
describe("GET /api/estadios/:id", () => {
    it("Deberia devolver un estadio con ID 20", async () => {
        const res = await request(app).get('/api/estadios/20');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual(
            expect.objectContaining({
                id_estadio: expect.any(Number),
                nombre: expect.any(String),
                capacidad: expect.any(Number),
                fecha_inauguracion: expect.any(String),
            })
        );
    });
}
);

// test route/estadios POST
describe("POST /api/estadios", () => {
    it("Deberia crear un estadio", async () => {
        const res = await request(app).post('/api/estadios').send(estadioAlta);
        expect(res.statusCode).toEqual(201);
        expect(res.body).toEqual(
            expect.objectContaining({
                id_estadio: expect.any(Number),
                nombre: expect.any(String),
                capacidad: expect.any(Number),
                fecha_inauguracion: expect.any(String),
            })
        );
    });
}
);

// test route/estadios/:id PUT
describe("PUT /api/estadios/:id", () => {
    it("Debe modificar un estadio con id 20", async () => {
        const res = await request(app).put('/api/estadios/20').send(estadioModificacion);
        expect(res.statusCode).toEqual(200);
    });
});

// test route/estadios/:id DELETE
describe("DELETE /api/estadios/:id", () => {
    it("Debe eliminar un estadio con id 20", async () => {
        const res = await request(app).delete('/api/estadios/20');
        expect(res.statusCode).toEqual(200);
    });
});