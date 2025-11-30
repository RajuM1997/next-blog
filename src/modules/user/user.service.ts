import { Prisma, User } from "@prisma/client";
import { prisma } from "../../config/db";

const createUser = async (payload: Prisma.UserCreateInput): Promise<User> => {
  const createdUser = await prisma.user.create({
    data: payload,
  });
  return createdUser;
};

const getAllFromDB = async () => {
  const result = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      picture: true,
      createdAt: true,
      updatedAt: true,
      role: true,
      status: true,
      posts: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  return result;
};

const getUserById = async (userId: number) => {
  const user = await prisma.user.findUniqueOrThrow({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      picture: true,
      createdAt: true,
      updatedAt: true,
      role: true,
      status: true,
      posts: true,
    },
  });
  return user;
};

const updateUser = async (payload: Partial<User>, id: number) => {
  const updatedUser = await prisma.user.update({
    where: {
      id,
    },
    data: payload,
  });
  return updatedUser;
};

const deleteUser = async (id: number) => {
  await prisma.user.delete({
    where: {
      id,
    },
  });
  return null;
};

export const userService = {
  createUser,
  getAllFromDB,
  getUserById,
  updateUser,
  deleteUser,
};
