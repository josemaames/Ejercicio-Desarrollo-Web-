# Imagen de Node: el contenedor instala dependencias y levanta el servidor de
# desarrollo de Angular. No hace falta instalar Node ni Angular CLI en tu equipo.
FROM node:22-alpine

WORKDIR /app

# Instalar dependencias primero para aprovechar la cache de capas
COPY package*.json ./
RUN npm install

# Copiar el resto del código fuente
COPY . .

# Puerto por defecto del dev-server de Angular
EXPOSE 4200

# "npm start" -> ng serve --host 0.0.0.0 --poll 500
CMD ["npm", "start"]
