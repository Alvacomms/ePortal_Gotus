# Gotus eLearning
This platform helps people to learn online whatever they want without attending school, which saves their time and a lot of money

## Ejecutar con Docker

Con Docker Desktop (o Docker Engine con Compose) instalado, desde la carpeta del proyecto:

```bash
docker compose up -d --build
```

Abre http://localhost:8090. Si ese puerto está ocupado, elige otro creando un archivo `.env` con `PORT=8095`. Para detenerlo:

```bash
docker compose down
```

## Videos animados del Tema 1

Los videos de `Video/` se generan con `tools/videos/` (requiere Node, Playwright, ffmpeg y, para la voz, Python):

```bash
python tools/videos/narrate.py MODEL.onnx VOICE.bin   # voz (ver instrucciones dentro del archivo)
node tools/videos/render.js
```
