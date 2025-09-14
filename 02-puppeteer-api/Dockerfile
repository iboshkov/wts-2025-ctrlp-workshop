FROM ghcr.io/puppeteer/puppeteer:24

WORKDIR /app

USER 0

COPY . .

RUN chown -R pptruser:pptruser /app

USER pptruser

RUN npm install

RUN npm run build

CMD ["node", "dist/server.js"]