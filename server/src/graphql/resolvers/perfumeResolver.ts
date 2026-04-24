import { PrismaClient } from "../../generated/prisma/index.js";

const prisma = new PrismaClient();

export const PerfumeResolvers = {
  Query: {
    getPerfumes: async (_: any, { filter }: { filter?: { brandId?: string; size?: number; concentration?: string } }) => {
      return await prisma.perfume.findMany({
        where: {
          ...(filter?.brandId && { brandId: filter.brandId }),
          ...(filter?.size || filter?.concentration
            ? {
                variants: {
                  some: {
                    ...(filter?.size && { size: filter.size }),
                    ...(filter?.concentration && { concentration: filter.concentration }),
                  },
                },
              }
            : {}),
        },
        include: { brand: true, variants: true },
      });
    },
    getPerfume: async (_: any, { id }: { id: string }) => {
      return await prisma.perfume.findUnique({
        where: { id },
        include: { brand: true, variants: true },
      });
    },
  },
  Mutation: {
    createPerfume: async (_: any, { params }: { params: { name: string; description: string; brandId: string; image?: string } }) => {
      return await prisma.perfume.create({
        data: {
          name: params.name,
          description: params.description,
          brandId: params.brandId,
          image: params.image,
        },
        include: { brand: true },
      });
    },
    deletePerfume: async (_: any, { id }: { id: string }) => {
      return await prisma.perfume.delete({
        where: { id },
      });
    },
    updatePerfume: async (_: any, { id, params }: { id: string; params: { name: string; description: string; brandId: string; image?: string } }) => {
      return await prisma.perfume.update({
        where: { id },
        data: {
          name: params.name,
          description: params.description,
          brandId: params.brandId,
          image: params.image,
        },
        include: { brand: true },
      });
    },
  },
};