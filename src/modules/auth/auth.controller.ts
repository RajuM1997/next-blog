import { Request, Response } from "express";
import { authService } from "./auth.service";

const loginWithEmailAndPassword = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginWithEmailAndPassword(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const authWithGoogle = async (req: Request, res: Response) => {
  try {
    const result = await authService.authWithGoogle(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

export const authController = {
  loginWithEmailAndPassword,
  authWithGoogle,
};
