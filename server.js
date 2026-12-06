const http = require('node:http');

const PORT = process.env.PORT || 3000;

const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Hola Mundo - DevOps</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: linear-gradient(135deg, #0f172a, #1e293b);
      color: #f8fafc;
      padding: 1.5rem;
    }
    main {
      max-width: 560px;
      width: 100%;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 16px;
      padding: 2.25rem;
      text-align: center;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
    }
    h1 { font-size: 2.25rem; margin-bottom: 0.75rem; color: #38bdf8; }
    p { font-size: 1.05rem; line-height: 1.6; color: #cbd5e1; }
    .badge {
      display: inline-block;
      margin-top: 1.25rem;
      padding: 0.4rem 0.9rem;
      border-radius: 999px;
      background: rgba(56, 189, 248, 0.15);
      border: 1px solid rgba(56, 189, 248, 0.35);
      color: #7dd3fc;
      font-size: 0.875rem;
    }
  </style>
</head>
<body>
  <main>
    <h1>¡Hola Mundo!</h1>
    <p>Aplicación web en Node.js corriendo dentro de un contenedor Docker para la práctica de Entrega Continua (DevOps).</p>
    <span class="badge">Node.js + Docker + Docker Hub</span>
  </main>
</body>
</html>`;

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok', message: 'Hola Mundo' }));
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor escuchando en http://0.0.0.0:${PORT}`);
});
