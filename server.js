const http = require('http');

const PORT = process.env.PORT || 3000;

const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My ECR App</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center;
           font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; }
    main { text-align: center; padding: 32px; border: 1px solid #334155; border-radius: 16px; }
    h1 { color: #38bdf8; }
  </style>
</head>
<body>
  <main>
    <h1>Mera pehla ECR app</h1>
    <p>Node.js + Docker + GitHub Actions + AWS ECR</p>
  </main>
</body>
</html>`;

http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(page);
}).listen(PORT, () => console.log(`Server running on port ${PORT}`));
