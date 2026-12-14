FROM node:24-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM python:3.13-alpine
WORKDIR /app

COPY --from=builder /app/out ./out
EXPOSE 3000
CMD ["python", "-m", "http.server", "--directory", "out", "3000"]
