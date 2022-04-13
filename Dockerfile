FROM node:10
WORKDIR /srv/app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "run", "production"]
