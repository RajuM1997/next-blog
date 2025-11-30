import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();

router.get("/", userController.getAllFromDB);
router.get("/:id", userController.getUserById);
router.post("/", userController.createUser);
router.patch("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);
export const userRouter = router;
