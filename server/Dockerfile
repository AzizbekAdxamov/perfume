FROM node:20-alpine

WORKDIR /server

COPY package*.json .

RUN npm install

COPY . .

RUN npx prisma generate

EXPOSE 4000

CMD sh -c "sleep 10 && npx prisma migrate deploy && npm run dev"