FROM node:20

WORKDIR /usr/src/app

COPY . .

WORKDIR /usr/src/app/react-practice-blog
RUN npm i
RUN npm run build

WORKDIR /usr/src/app/backend-practice-blog
RUN npm i

EXPOSE 3001

CMD [ "node", "app.js" ]