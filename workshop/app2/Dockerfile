

FROM node:20-alpine

WORKDIR /app


COPY package* ./

RUN npm install
EXPOSE 5173
COPY . . 


CMD npm run dev
