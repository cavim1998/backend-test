import express from "express";
import {
  createUserController,
  deleteUserController,
  getUserByIdController,
  getUsersController,
  updateUserController,
} from "../controllers/userController";
import { verifyRole, verifyToken } from "../middlewares/jwtMiddleware";

const router = express.Router();

router.get(
  "/",
  verifyToken(process.env.JWT_SECRET!),
  verifyRole(["SUPER_ADMIN", "ADMIN"]),
  getUsersController
);
router.get("/:id", getUserByIdController);
router.post("/", createUserController);
router.patch("/:id", updateUserController);
router.delete("/:id", deleteUserController);

export default router;
