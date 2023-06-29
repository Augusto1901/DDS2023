const request = require("supertest")
const app = require("../index")

equipoAlta = {
    nombre: "Chaco Forever",
    fundacion: new Date().toISOString(),
    pais: "Argentina",
    titulos: 0.,
    presidente: 321,
    estadio: 349482
}

equipoModificacion = {
    id_equipo: 1,
    nombre: "Chaco Forever",
    fundacion: new Date().toISOString(),
    pais: "Argentina",
    titulos: 0.,
    presidente: 321,
    estadio: 349482
}

// test controllers/equipo GET
describe ("GET /api/equipos", () => {
    it("Debería devolver todos los equipos", async () => {
        const res = await request(app).get("api/equipos")
        expect(res.statusCode).toEqual(200)
        expect(res.body).toEqual(
            expect.objectContaining({
                Items:
                expect.arrayContaining([
                    expect.objectContaining({
                        id_equipo: expect.any(Number),
                        nombre: expect.any(String),
                        fundacion: expect.any(String),
                        pais: expect.any(String),
                        titulos: expect.any(Number),
                        presidente: expect.any(Number),
                        estadio: expect.any(Number)
                    })
                ]),
                RegistrosTotal: expect.any(Number)
            })
        )
    })
})

//test controllers/equipos GET:id
describe ("GET /api/equipos/:id", () => {
    it("Debería devolver el equipo con el id 1", async () => {
        const res = await request(app).get("api/equipos")
        expect(res.statusCode).toEqual(200)
        expect(res.body).toEqual(
            expect.objectContaining({
                id_equipo: expect.any(Number),
                nombre: expect.any(String),
                fundacion: expect.any(String),
                pais: expect.any(String),
                titulos: expect.any(Number),
                presidente: expect.any(Number),
                estadio: expect.any(Number)
            })
        )
    })
})

//test controllers/equipos POST
describe ("POST /api/equipos/:id", () => {
    it("Debería devolver el equipo con el id 1", async () => {
        const res = await (await request(app).post("api/equipos")).send(equipoAlta)
        expect(res.statusCode).toEqual(200)
        expect(res.body).toEqual(
            expect.objectContaining({
                id_equipo: expect.any(Number),
                nombre: expect.any(String),
                fundacion: expect.any(String),
                pais: expect.any(String),
                titulos: expect.any(Number),
                presidente: expect.any(Number),
                estadio: expect.any(Number)
            })
        )
    })
})

//test controllers/equipos PUT
describe("PUT /api/equipos/:id", () => {
    it("Deberia devolver el equipo con el id 1 modificado", async () => {
      const res = await request(app).put("/api/equipos/1").send(equipoModificacion);
      expect(res.statusCode).toEqual(200);
    });
  });

//test controllers/equipos DELETE
describe("DELETE /api/equipos/:id", () => {
    it("Deberia devolver el equipo con el id 1 modificado", async () => {
      const res = await request(app).delete("/api/equipos/1");
      expect(res.statusCode).toEqual(200);
    });
  });