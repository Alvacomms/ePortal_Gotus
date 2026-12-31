# Gotus eLearning
This platform helps people to learn online whatever they want without attending school, which saves their time and a lot of money

## Ejecutar con Docker

Con Docker Desktop (o Docker Engine con Compose) instalado, desde la carpeta del proyecto:

```bash
docker compose up -d --build
```

Abre http://localhost:8080. Para detenerlo:

```bash
docker compose down
```

## Videos animados del Tema 1

Los videos de `Video/` se generan con `tools/videos/` (requiere Node, Playwright y ffmpeg):

```bash
node tools/videos/render.js
```
