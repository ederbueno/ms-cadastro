# Build stage
FROM node:20-alpine as builder

WORKDIR /app

# Copiar package files
COPY package.json ./

# Instalar pnpm
RUN npm install -g pnpm

# Instalar dependências
RUN pnpm install --no-frozen-lockfile

# Copiar código e configs
COPY tsconfig.json tsconfig.build.json nest-cli.json ./
COPY . .

# Gerar cliente Prisma
RUN npx prisma generate

# Build
RUN pnpm run build

# Runtime stage
FROM node:20-alpine

# Instalar OpenSSL para o Prisma
RUN apk add --no-cache openssl libc6-compat

WORKDIR /app

# Copiar package files
COPY package.json ./

# Instalar pnpm
RUN npm install -g pnpm

# Instalar apenas dependências de produção
RUN pnpm install --no-frozen-lockfile --prod

# Copiar código compilado
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY prisma ./prisma

# Gerar Prisma Client na runtime
RUN npx prisma generate

# Health check
HEALTHCHECK --interval=10s --timeout=5s --retries=5 \
  CMD node -e "require('http').get('http://localhost:3004', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Executar migrations e seedtar
CMD ["sh", "-c", "npx prisma db push --skip-generate && npx prisma db seed && node dist/src/main.js"]
