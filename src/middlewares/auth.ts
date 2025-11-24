const { verificarToken} = require("../utils/jwt");


function authMiddleware(req: any, res: any, next: any) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verificarToken(token);

    if(!decoded) {
        return  res.status(401).json({ message: "Invalid token" });
    }

    req.user = decoded;
    next();
}

module.exports = authMiddleware;