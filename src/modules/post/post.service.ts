import { Post, Prisma } from "@prisma/client";
import { prisma } from "../../config/db";

const createPost = async (payload: Prisma.PostCreateInput): Promise<Post> => {
  const post = await prisma.post.create({
    data: payload,
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
  return post;
};

const getAllPost = async () => {
  const posts = await prisma.post.findMany();
  return posts;
};

const updatePost = async (id: number, payload: Partial<Post>) => {
  const updatedPost = await prisma.post.update({
    where: {
      id,
    },
    data: payload,
  });
  return updatedPost;
};

const getPostById = async (id: number) => {
  const post = await prisma.post.findUniqueOrThrow({
    where: {
      id,
    },
  });
  return post;
};

const deletePost = async (id: number) => {
  await prisma.post.delete({
    where: {
      id,
    },
  });
  return null;
};

export const postService = {
  createPost,
  getAllPost,
  updatePost,
  getPostById,
  deletePost,
};
