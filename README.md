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
