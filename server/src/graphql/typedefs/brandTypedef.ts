export const BrandTypeDefs = `#graphql
  input Args {
    name: String!
    image: String
  }
  
  type Brand {
    id: ID
    name: String
    image: String
    perfume: [Perfume]
    createdAt: String
  }

  extend type Query {
    getBrands: [Brand]
  }

  extend type Mutation {
    createBrand(params: Args): Brand
    deleteBrand(id: ID!): Brand
  }
`;