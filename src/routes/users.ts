import { Router } from "express";
import * as userController from "../controllers/user";
const authMiddleware =require('../middlewares/auth')

const router = Router();

router.post("/InsertCategory",authMiddleware, userController.createCategory)
    .post("/UpdateCategory",authMiddleware, userController.updateCategory)
    .get("/GetCategory", userController.getCategory)
    .delete("/DeleteCategory",authMiddleware, userController.deleteCategory)
    .get("/GetCategoryById", userController.getCategoryById)
    .post("/AddVideoGame",authMiddleware, userController.addVideoGame)
    .get("/GetVideoGameByCategoryId", userController.getVideoGameByCategoryId)
    .get("/GetVideoGames", userController.getVideoGames)
    .post("/UpdateVideoGame",authMiddleware, userController.updateVideoGame)
    .delete("/DeleteVideoGame",authMiddleware, userController.deleteVideoGame)
    .post("/LoginUser", userController.login);

export default router;