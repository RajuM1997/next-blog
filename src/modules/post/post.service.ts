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

const getAllPost = async ({
  page,
  limit,
  search,
  isFeatured,
  tags,
}: {
  page: number;
  limit: number;
  search?: string;
  isFeatured?: boolean;
  tags: string[];
}) => {
  const skip = (page - 1) * limit;
  const where: any = {
    AND: [
      search && {
        OR: [
          {
            title: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            content: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      },
      typeof isFeatured === "boolean" && { isFeatured },
      tags?.length > 0 && {
        tags: {
          hasEvery: tags,
        },
      },
    ].filter(Boolean),
  };
  const posts = await prisma.post.findMany({
    skip: skip,
    take: limit,
    where,
    include: {
      author: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  const total = await prisma.post.count({ where });
  return {
    data: posts,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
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
  return await prisma.$transaction(async (tx) => {
    await tx.post.update({
      where: { id },
      data: {
        views: {
          increment: 1,
        },
      },
    });
    return await tx.post.findUniqueOrThrow({
      where: {
        id,
      },
    });
  });
};

const deletePost = async (id: number) => {
  await prisma.post.delete({
    where: {
      id,
    },
  });
  return null;
};

const getBlogStat = async () => {
  return await prisma.$transaction(async (tx) => {
    const aggregates = await tx.post.aggregate({
      _count: true,
      _sum: { views: true },
      _avg: { views: true },
      _max: { views: true },
      _min: { views: true },
    });
    const featuredCount = await tx.post.count({
      where: {
        isFeatured: true,
      },
    });
    const topFeatured = await tx.post.findFirst({
      where: {
        isFeatured: true,
      },
      orderBy: {
        views: "desc",
      },
    });
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);
    const lastWeekPostCount = await tx.post.count({
      where: {
        createdAt: {
          gte: lastWeek,
        },
      },
    });
    return {
      stats: {
        total: aggregates._count ?? 0,
        totalView: aggregates._sum.views ?? 0,
        avgView: aggregates._avg.views ?? 0,
        maxView: aggregates._max.views ?? 0,
        minView: aggregates._min.views ?? 0,
      },
      featured: {
        count: featuredCount,
        topPost: topFeatured,
      },
      lastWeekPostCount,
    };
  });
};

export const postService = {
  createPost,
  getAllPost,
  updatePost,
  getPostById,
  deletePost,
  getBlogStat,
};
