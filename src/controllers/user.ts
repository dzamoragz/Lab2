import { Request, Response } from "express";
import * as userDAL from "../dataAccess/user";
const {generarToken} = require("../utils/jwt");

export async function createCategory(req: Request, res: Response) {
  const { nombre } = req.body;

  try {
    const newCategoryId = await userDAL.createCategory(nombre);
    res.status(201).json({ categoryId: newCategoryId });
  } catch (error) {
    console.error("ERROR createCategory:", error);
    res.status(500).json({ error: 'Error creating category' });
  }
}


export async function updateCategory(req: Request, res: Response) {
  const { id,nombre } = req.body;

  try {
    const updatedCategoryId = await userDAL.updateCategory(id,nombre);
    res.status(201).json({ categoryId: updatedCategoryId });
  } catch (error) {
    console.error("ERROR  updating Category:", error);
    res.status(500).json({ error: 'Error updating category' });
}
}

export async function getCategory(req: Request, res: Response) {

  try {
      const tableCategory= await userDAL.getCategory();
      res.status(200).json({ data: tableCategory });
  } catch (error) {
      console.error("ERROR getting Category's table:", error);
      res.status(500).json({ error: "Error getting category's table" });
  }
}

export async function deleteCategory(req: Request, res: Response) {
  const { id } = req.body;

  try {
    const deletedCategory = await userDAL.deleteCategory(id);

    if (!deletedCategory) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.status(200).json({ deleteCategory : deletedCategory });
  } catch (error) {
    console.error("ERROR deleting Category:", error);
    res.status(500).json({ error: "Error deleting category" });
  }
}

export async function getCategoryById(req: Request, res: Response) {
    const { id } = req.body;

    try {
        const categoria = await userDAL.getCategoryById(id);

        if (!categoria) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.status(200).json({ categoria });

    } catch (error) {
        console.error("ERROR in getCategoryById:", error);
        res.status(500).json({ error: "Error retrieving category" });
    }
}

// Additional controller functions can be added here

export async function addVideoGame(req: Request, res: Response) {
  const { idCategoria, nombre } = req.body;

  try {
    const newVideoGame = await userDAL.addVideoGame(idCategoria,nombre);
    res.status(201).json({ videogameId: newVideoGame });
  } catch (error) {
    console.error("ERROR adding videogame:", error);
    res.status(500).json({ error: 'error adding videogame' });
  }
}

export async function getVideoGameByCategoryId(req: Request, res: Response) {
  const { idCategoria } = req.body;

  try {
    const videogameList = await userDAL.getVideoGameByCategoryId(idCategoria);
    res.status(201).json({ data: videogameList  });
  } catch (error) {
    console.error("ERROR getting videogames:", error);
    res.status(500).json({ error: 'error getting videogames' });
  }
}

export async function getVideoGames(req: Request, res: Response) {

  try {
      const tableVideogames= await userDAL.getVideoGames();
      res.status(200).json({ data: tableVideogames });
  } catch (error) {
      console.error("ERROR getting Videogame's table:", error);
      res.status(500).json({ error: "Error getting Videogame's table" });
  }
}

export async function updateVideoGame(req: Request, res: Response) {
  const { idVideoJuego, idCategoria, nombre } = req.body;

  // 1. Validar datos obligatorios
  if (!idVideoJuego || !idCategoria || !nombre) {
    return res.status(400).json({
      error: "Los campos idVideoJuego, idCategoria y nombre son obligatorios."
    });
  }

  try {
    // 2. Llamar al DAL
    const updatedId = await userDAL.updateVideoGame(idVideoJuego, idCategoria, nombre);

    // 3. Si DAL devuelve null → no existe el videojuego
    if (!updatedId) {
      return res.status(404).json({
        error: "El videojuego no existe o no se pudo actualizar."
      });
    }

    // 4. Respuesta de éxito
    return res.status(200).json({
      message: "Videojuego actualizado correctamente",
      videogameId: updatedId
    });

  } catch (error) {
    console.error("ERROR updating Videogame:", error);

    // 5. Error general
    return res.status(500).json({
      error: "Ocurrió un error al actualizar el videojuego."
    });
  }
}
export async function deleteVideoGame(req: Request, res: Response) {
  const { id } = req.body;

  try {
    const deletedVideogame = await userDAL.deleteVideoGame(id);

    if (!deletedVideogame) {
      return res.status(404).json({ message: "Videogame not found" });
    }

    res.status(200).json({ deletedVideogame : deletedVideogame });
  } catch (error) {
    console.error("ERROR deleting videogame:", error);
    res.status(500).json({ error: "Error deleting Videogame" });
  }
}


export async function login(req: Request, res: Response) {
    const { username, password } = req.body;

    // Validar que no vengan vacíos
    if (!username || !password) {
        return res.status(400).json({
            message: "Usuario y contraseña requeridos"
        });
    }

    // Obtener el usuario
    const user = await userDAL.getUserByUsername(username);

    if (!user) {
        return res.status(404).json({
            message: "Usuario no encontrado"
        });
    }

    // Verificar si está activo
    if (!user.state) {
        return res.status(403).json({
            message: "Usuario bloqueado"
        });
    }

    // Validar contraseña (por ahora sin bcrypt)
    if (password !== user.password) {
        return res.status(401).json({
            message: "Contraseña incorrecta"
        });
    }

    // Todo bien
    const token = generarToken(user);
    return res.status(200).json({
        message: "Login exitoso",
        username: user.username,
        token
    });
}