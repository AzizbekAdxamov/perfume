import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

import { BrandTypeDefs } from './graphql/typedefs/brandTypedef.ts';
import { BrandResolvers } from './graphql/resolvers/brandResolver.ts';
import { PerfumeTypeDefs } from './graphql/typedefs/perfumeTypedef.ts';
import { PerfumeResolvers } from './graphql/resolvers/perfumeResolver.ts';
import { VariantTypeDefs } from './graphql/typedefs/variantTypedef.ts';
import { VariantResolvers } from './graphql/resolvers/variantResolver.ts';

// Uploads papkasi
const uploadsDir = '/server/uploads';
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

// Express — upload uchun
const app = express();
app.use(cors());
app.use('/uploads', express.static(uploadsDir));
app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'Fayl yuklanmadi' });
    return;
  }
  res.json({ url: `/uploads/${req.file.filename}` });
});
app.listen(5000, '0.0.0.0', () => console.log('📁 Upload server: http://localhost:5000'));

// Apollo GraphQL
const typeDefs = `#graphql
  type Query
  type Mutation
  ${BrandTypeDefs}
  ${PerfumeTypeDefs}
  ${VariantTypeDefs}
`;

const resolvers = {
  Query: {
    ...BrandResolvers.Query,
    ...PerfumeResolvers.Query,
    ...VariantResolvers.Query,
  },
  Mutation: {
    ...BrandResolvers.Mutation,
    ...PerfumeResolvers.Mutation,
    ...VariantResolvers.Mutation,
  },
};

const server = new ApolloServer({ typeDefs, resolvers });
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀  Server ready at: ${url}`);