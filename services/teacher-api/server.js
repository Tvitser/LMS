const http = require('http');
function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}
http.createServer((req, res) => {
  if (req.url === '/health') return json(res, 200, { status: 'ok', service: 'teacher-api' });
  if (req.url === '/dashboard') return json(res, 200, { students: 48, reviewsPending: 12, lessonsThisWeek: 8, reviewedThisMonth: 86 });
  json(res, 404, { error: 'Маршрут не найден' });
}).listen(Number(process.env.PORT || 3003), '0.0.0.0');
