export const PerfumeTypeDefs = `#graphql
  type Perfume {
    id: ID
    name: String
    description: String
    image: String
    brandId: String
    brand: Brand
    variants: [Variant]
    createdAt: String
    updatedAt: String
  }

  input PerfumeArgs {
    name: String!
    description: String!
    brandId: String!
    image: String
  }

  input PerfumeFilterArgs {
    brandId: String
    size: Int
    concentration: String
  }

  extend type Query {
    getPerfumes(filter: PerfumeFilterArgs): [Perfume]
    getPerfume(id: ID!): Perfume
  }

  extend type Mutation {
    createPerfume(params: PerfumeArgs): Perfume
    deletePerfume(id: ID!): Perfume
    updatePerfume(id: ID!, params: PerfumeArgs): Perfume
  }
`;