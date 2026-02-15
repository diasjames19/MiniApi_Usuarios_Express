# Imagem base leve
FROM node:22-alpine

# Diretório interno
WORKDIR /app

# Copia package.json primeiro (melhor cache)
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia o restante do projeto
COPY . .

# Expõe porta
EXPOSE 3000

# Comando para iniciar aplicação
CMD ["npm", "start"]
