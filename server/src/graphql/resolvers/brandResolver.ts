import { PrismaClient } from "../../generated/prisma/index.js";

const prisma = new PrismaClient();

export const BrandResolvers = {
  Query: {
    getBrands: async () => {
      return await prisma.brand.findMany();
    },
  },
  Mutation: {
    createBrand: async (_: any, { params }: { params: { name: string; image?: string } }) => {
      return await prisma.brand.create({
        data: { 
          name: params.name,
          image: params.image,
        },
      });
    },
    deleteBrand: async (_: any, { id }: { id: string }) => {
      return await prisma.brand.delete({
        where: { id },
      });
    },
  },
};