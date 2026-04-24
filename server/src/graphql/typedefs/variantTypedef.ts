export const VariantTypeDefs = `#graphql
  type Variant {
    id: ID
    price: Int
    size: Int
    concentration: String
    perfumeId: String
    createdAt: String
  }

  input VariantArgs {
    price: Int!
    size: Int!
    concentration: String!
    perfumeId: String!
  }

  extend type Query {
    getVariants: [Variant]
    getVariant(id: ID!): Variant
  }

  extend type Mutation {
    createVariant(params: VariantArgs): Variant
    deleteVariant(id: ID!): Variant
    updateVariant(id: ID!, params: VariantArgs): Variant
  }
`;