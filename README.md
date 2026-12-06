# Práctica Entrega Continua - Hola Mundo con Docker

Aplicación web **Hola Mundo** desarrollada en **Node.js**, empaquetada con **Docker** y publicada en **Docker Hub**.

## Imagen en Docker Hub

- **Repositorio Docker Hub:** https://hub.docker.com/r/adrixn23/hola-mundo-devops
- **Pull de la imagen:**
  ```bash
  docker pull adrixn23/hola-mundo-devops:latest
  ```

## Ejecutar localmente con Node.js

```bash
npm start
```

La aplicación estará disponible en `http://localhost:3000` (y `/health` para healthcheck en JSON).

## Construir y ejecutar con Docker

```bash
docker build -t adrixn23/hola-mundo-devops:latest .
docker run -d -p 3000:3000 --name hola-mundo adrixn23/hola-mundo-devops:latest
```

## CI/CD con GitHub Actions

El workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) se ejecuta en cada `push` a `main` para construir la imagen Docker, subirla a Docker Hub y disparar el despliegue en Render.

Secrets requeridos en GitHub (`Settings → Secrets and variables → Actions`):
- `DOCKERHUB_USERNAME`: Usuario de Docker Hub (`adrixn23`)
- `DOCKERHUB_TOKEN`: Access Token de Docker Hub
- `RENDER_SERVICE_ID`: ID del Web Service en Render (ej. `srv-...`)
- `RENDER_API_KEY`: API Key de Render

