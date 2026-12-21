const http = require('http');
function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}
http.createServer((req, res) => {
  if (req.url === '/health') return json(res, 200, { status: 'ok', service: 'admin-api' });
  if (req.url === '/dashboard') return json(res, 200, { users: 1284, activeCourses: 36, activeLessons: 124, requests: 18 });
  json(res, 404, { error: 'Маршрут не найден' });
}).listen(Number(process.env.PORT || 3004), '0.0.0.0');
