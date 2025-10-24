const http = require("http");

const PORT = process.env.PORT || 5173;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>EventHub Frontend</title>
        <meta charset="utf-8">
    </head>
    <body>
        <h1>EventHub Frontend OK</h1>
        <p>Plateforme de gestion d'événements</p>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Frontend server running on port ${PORT}`);
});
