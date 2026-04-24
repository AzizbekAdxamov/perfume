import { PrismaClient } from "../../generated/prisma/index.js";

const prisma = new PrismaClient();

export const VariantResolvers = {
  Query: {
    getVariants: async () => {
      return await prisma.variants.findMany({
        include: { perfume: true },
      });
    },
    getVariant: async (_: any, { id }: { id: string }) => {
      return await prisma.variants.findUnique({
        where: { id },
        include: { perfume: true },
      });
    },
  },
  Mutation: {
    createVariant: async (_: any, { params }: { params: { price: number; size: number; concentration: string; perfumeId: string } }) => {
      return await prisma.variants.create({
        data: {
          price: params.price,
          size: params.size,
          concentration: params.concentration,
          perfumeId: params.perfumeId,
        },
        include: { perfume: true },
      });
    },
    deleteVariant: async (_: any, { id }: { id: string }) => {
      return await prisma.variants.delete({
        where: { id },
      });
    },
    updateVariant: async (_: any, { id, params }: { id: string; params: { price: number; size: number; concentration: string; perfumeId: string } }) => {
      return await prisma.variants.update({
        where: { id },
        data: {
          price: params.price,
          size: params.size,
          concentration: params.concentration,
          perfumeId: params.perfumeId,
        },
        include: { perfume: true },
      });
    },
  },
};