import { pool } from "./../db/pool";

export async function createCategory(nombre: string) {
    const result = await pool.query('SELECT Insert_Categoria($1) AS resultado',[nombre]);
    return result.rows[0].resultado;
}

export async function updateCategory(id: number, nombre: string) {
    const result = await pool.query('SELECT Update_Categoria($1,$2) AS resultado',[id,nombre]);
    return result.rows[0].resultado;
}

export async function getCategory() {
    const result = await pool.query('SELECT * FROM get_all_categorias()');
    return result.rows; 
}

export async function deleteCategory(id: number) {
  const result = await pool.query("SELECT Delete_Categoria($1) AS resultado",[id]);
  return result.rows[0].resultado; // null si no existía
}

export async function getCategoryById(id: number) {
    const result = await pool.query("SELECT * FROM get_categoria_por_id($1)", [id]);
    return result.rows[0] || null; // Si no encuentra, retorna null
}

export async function addVideoGame(idCategoria: number, nombre: string) {
    const result = await pool.query('SELECT Insert_VideoJuego($1,$2) AS resultado',[idCategoria,nombre]);
    return result.rows[0].resultado;
}

export async function getVideoGameByCategoryId(id: number) {
    const result = await pool.query("SELECT * FROM get_videogames_by_category($1)", [id]);
    return result.rows || null; // Si no encuentra, retorna null
}

export async function getVideoGames() {
    const result = await pool.query('SELECT * FROM  get_all_videogames()');
    return result.rows; 
}

export async function updateVideoGame(idJuego : number, idCategoria: number, nombre: string) {
    const result = await pool.query('SELECT  Update_VideoJuego($1,$2,$3) AS resultado',[idJuego,idCategoria,nombre]);
    return result.rows[0].resultado;
}

export async function deleteVideoGame(id: number) {
  const result = await pool.query("SELECT Delete_VideoJuego($1) AS resultado",[id]);
  return result.rows[0].resultado; // null si no existía
}


export async function login(username: string) {
    const result = await pool.query(
        "SELECT * FROM login_user_vla($1)",
        [username]
    );
    return result.rows[0] || null; // si no existe, retorna null
}

export async function getUserByUsername(username: string): Promise<IUser | null> {
    const result = await pool.query(
        "SELECT id, username, password, state FROM usersvla WHERE username = $1",
        [username]
    );

    if (result.rows.length === 0) {
        return null;
    }

    return result.rows[0] as IUser;
}

export interface IUser {
    id: number;
    username: string;
    password: string;
    state: boolean;
}
