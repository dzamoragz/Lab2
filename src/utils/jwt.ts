import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.SECRET_KEY || "mi_clave_secreta";

export function generarToken(usuario: any) {
    return jwt.sign(
        { username: usuario.username },
        SECRET_KEY,
        { expiresIn: "1h" }
    );
}

export function verificarToken(token: string) {
    try {
        return jwt.verify(token, SECRET_KEY);
    } catch (err) {
        return null;
    }
}