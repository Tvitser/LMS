const http = require('http');
function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}
http.createServer((req, res) => {
  if (req.url === '/health') return json(res, 200, { status: 'ok', service: 'student-api' });
  if (req.url === '/dashboard') return json(res, 200, { activeCourses: 2, completedLessons: 27, studyHours: 42, newWords: 318 });
  json(res, 404, { error: 'Маршрут не найден' });
}).listen(Number(process.env.PORT || 3002), '0.0.0.0');
