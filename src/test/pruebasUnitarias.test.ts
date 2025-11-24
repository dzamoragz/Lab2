const { login, updateVideoGame, deleteVideoGame } = require("../controllers/user");
const userDAL = require("../dataAccess/user");

jest.mock("../dataAccess/user", () => ({
    getUserByUsername: jest.fn(),
    updateVideoGame: jest.fn(),
    deleteVideoGame: jest.fn()
}));

describe("Login", () => {

    test("Debe responder 401 si la contraseña es incorrecta", async () => {
        const req = {
            body: {
                username: "usuario_prueba",
                password: "contraseña_incorrecta"
            }
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        // Mock de usuario existente en DB
        userDAL.getUserByUsername.mockResolvedValue({
            username: "usuario_prueba",
            password: "contraseña_correcta",
            state: true
        });

        await login(req, res);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({
            message: "Contraseña incorrecta"
        });
    });

});


describe("Login", () => {

    test("Debe responder 200 si la contraseña es correcta", async () => {
        const req = {
            body: {
                username: "derril",
                password: "1234"
            }
        };

        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        // Mock de usuario existente en DB
        userDAL.getUserByUsername.mockResolvedValue({
            username: "derril",
            password: "1234",
            state: true
        });

        await login(req, res);

        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            message: "Login exitoso",
            username: "derril"
        });
    });

});

describe("updateVideoGame controller", () => {
  beforeEach(() => jest.clearAllMocks());

  test("Debe devolver 200 cuando se actualiza correctamente", async () => {
    const req = {
      body: {
        idVideoJuego: 10,
        idCategoria: 5,
        nombre: "Nuevo nombre"
      }
    };

    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    userDAL.updateVideoGame.mockResolvedValue(10);

    await updateVideoGame(req, res);

    expect(userDAL.updateVideoGame).toHaveBeenCalledWith(10, 5, "Nuevo nombre");
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
         message: "Videojuego actualizado correctamente",
         videogameId: 10 });
  });

  test("Debe devolver 404 si no existe el videojuego", async () => {
    const req = {
      body: { idVideoJuego: 999, idCategoria: 1, nombre: "X" }
    };

    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    userDAL.updateVideoGame.mockResolvedValue(null);

    await updateVideoGame(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: "El videojuego no existe o no se pudo actualizar." });
  });
});




//deleteVideoGame tests

describe("deleteVideoGame controller", () => {
  beforeEach(() => jest.clearAllMocks());

  test("Debe devolver 200 cuando se borra correctamente", async () => {
    const req = {
      body: {
        id: 10
      }
    };

    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    userDAL.deleteVideoGame.mockResolvedValue(10);

    await deleteVideoGame(req, res);

    expect(userDAL.deleteVideoGame).toHaveBeenCalledWith(10);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ deletedVideogame : 10});
  });

  test("Debe devolver 404 si no existe el videojuego", async () => {
    const req = {
      body: { id: 999}
    };

    const res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    userDAL.deleteVideoGame.mockResolvedValue(null);

    await deleteVideoGame(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({message: "Videogame not found" });
  });
});


