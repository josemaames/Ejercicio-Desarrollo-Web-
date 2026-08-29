# Frontend Demo · Angular + Docker

Proyecto frontend de demostración construido con **Angular 16 (TypeScript)** y servido
con **Nginx** dentro de un contenedor **Docker** (build multi-stage).

## Requisitos

- Node.js 16+ y npm (para desarrollo local)
- Docker + Docker Compose (para el despliegue en contenedor)

## Desarrollo local

```bash
npm install
npm start
```

App en `http://localhost:4200` con recarga en caliente.

## Ejecutar con Docker

```bash
docker compose up --build
```

App en `http://localhost:8080`.

Para detener:

```bash
docker compose down
```

## Estructura

```
src/app/app.component.*   Componente raíz con la UI de demo (contador + tema + cards)
Dockerfile               Stage 1: build Angular / Stage 2: Nginx
nginx.conf               Configuración SPA (fallback a index.html) + gzip + cache
docker-compose.yml       Servicio web, puerto 8080 -> 80
```

## Scripts

| Comando         | Descripción                        |
|-----------------|------------------------------------|
| `npm start`     | Servidor de desarrollo (4200)      |
| `npm run build` | Build de producción en `dist/`     |
| `npm test`      | Tests unitarios (Karma + Jasmine)  |
