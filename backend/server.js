const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("EventHub DevOps OK (backend)");
});

server.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
