# Fase 1: Instalar dependencias
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Fase 2: Construir la aplicación (TypeScript a JavaScript)
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Fase 3: Imagen final ligera (solo el código JS compilado)
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Copiar el código compilado (dist) y archivos necesarios
COPY --from=builder /app/dist ./dist
COPY package*.json ./
# Instalar solo las dependencias de producción
RUN npm ci --omit=dev
# Crea un usuario no-root para seguridad
RUN addgroup -S nodegrp && adduser -S nodeusr -G nodegrp
USER nodeusr
EXPOSE 3000
CMD ["node", "dist/main.js"]