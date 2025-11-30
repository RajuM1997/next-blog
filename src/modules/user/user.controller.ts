import { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUser(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const getAllFromDB = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllFromDB();
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const getUserById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await userService.getUserById(Number(id));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await userService.updateUser(req.body, Number(id));
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    await userService.deleteUser(Number(id));
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json(error);
  }
};

export const userController = {
  createUser,
  getAllFromDB,
  getUserById,
  updateUser,
  deleteUser,
};
