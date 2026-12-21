# Lingua LMS

Адаптивная LMS-платформа для онлайн-школы английского языка с дэшбордами Student, Teacher и Admin.

## Роли

- **Student** — курсы, расписание, задания и прогресс.
- **Teacher** — классы, занятия, проверка работ и активность учеников.
- **Admin** — пользователи, курсы, занятия, отчёты и системные события.

Данные для демонстрационного входа задаются локально в интерфейсе приложения.

## Локальный запуск

```bash
npm install
npm run dev
```

Приложение будет доступно по адресу `http://localhost:5173`.

Для production-сборки:

```bash
npm run build
npm run preview
```

## Docker

Архитектура состоит из gateway-прокси, frontend-контейнера и отдельных API-сервисов для ролей:

- `gateway` — nginx reverse proxy.
- `frontend` — React-приложение.
- `student-api` — данные дэшборда Student.
- `teacher-api` — данные дэшборда Teacher.
- `admin-api` — данные дэшборда Admin.

Собрать Docker-образы:

```bash
docker build -f docker/frontend.Dockerfile -t lms/frontend:local .
docker build -f docker/nginx.Dockerfile -t lms/gateway:local .
docker build -t lms/student-api:local services/student-api
docker build -t lms/teacher-api:local services/teacher-api
docker build -t lms/admin-api:local services/admin-api
```

Запустить контейнеры:

```bash
docker compose up --build
```

После запуска frontend доступен через gateway на `http://localhost:80`.

## API-маршруты

| Сервис | Healthcheck | Дэшборд |
| --- | --- | --- |
| Student API | `/api/student/health` | `/api/student/dashboard` |
| Teacher API | `/api/teacher/health` | `/api/teacher/dashboard` |
| Admin API | `/api/admin/health` | `/api/admin/dashboard` |

API-сервисы возвращают демо-данные и не требуют внешней базы данных.
