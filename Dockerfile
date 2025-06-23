FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=development

COPY package*.json ./

RUN apk add --no-cache curl
RUN npm install

COPY . .

HEALTHCHECK CMD curl --silent --fail http://localhost:5173 || exit 1

CMD ["npm", "run", "dev", "--", "--host"]
