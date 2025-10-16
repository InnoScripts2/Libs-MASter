# Indium API Server - Node.js API Server

Масштабируемый RESTful API сервер с поддержкой WebSocket, аутентификацией и интеграцией баз данных.

## 🚀 Технологический стек
- Node.js 18+ (LTS)
- TypeScript
- Express.js
- MongoDB + Mongoose
- Redis (кеширование)
- Socket.io (WebSocket)
- JWT (аутентификация)
- Winston (логирование)

## 📦 Установка
```
git clone <repository-url>
cd server
npm install
cp .env.example .env
# Настрой переменные в .env файле
npm run dev
```

## 🏗️ Структура проекта
```
server/
├── Dockerfile
├── CHANGELOG.md
├── README.md
├── ecosystem.config.js
├── docker-compose.yml
├── package.json
├── tsconfig.json
├── jest.config.ts
├── .env.example
├── .env.test
├── .eslintrc.json
├── .prettierrc
├── .gitignore
├── LICENSE
├── logs/
│   └── .gitkeep
├── uploads/
│   └── .gitkeep
├── src/
│   ├── index.ts
│   ├── app.ts
│   ├── config/
│   │   ├── database.ts
│   │   ├── env.ts
│   │   ├── logger.ts
│   │   ├── multer.ts
│   │   └── redis.ts
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── file.controller.ts
│   │   ├── health.controller.ts
│   │   └── user.controller.ts
│   ├── jobs/
│   │   └── offline-queue.job.ts
│   ├── middlewares/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── rate-limiter.middleware.ts
│   │   ├── request-context.middleware.ts
│   │   ├── request-logger.middleware.ts
│   │   └── security.middleware.ts
│   ├── models/
│   │   ├── file.model.ts
│   │   ├── offline-task.model.ts
│   │   └── user.model.ts
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── file.routes.ts
│   │   ├── health.routes.ts
│   │   ├── index.ts
│   │   └── user.routes.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── cache.service.ts
│   │   ├── email.service.ts
│   │   ├── file.service.ts
│   │   ├── offline-queue.service.ts
│   │   ├── socket.service.ts
│   │   └── token.service.ts
│   ├── sockets/
│   │   └── index.ts
│   ├── types/
│   │   ├── express-mongo-sanitize.d.ts
│   │   ├── express/
│   │   │   └── index.d.ts
│   │   ├── hpp.d.ts
│   │   └── xss-clean.d.ts
│   ├── utils/
│   │   ├── api-error.ts
│   │   ├── http-status.ts
│   │   ├── password.ts
│   │   └── request-id.ts
│   └── validators/
│       ├── auth.validator.ts
│       └── user.validator.ts
└── tests/
    ├── integration/
    │   └── health.test.ts
    ├── unit/
    │   └── token.service.test.ts
    └── setup.ts
```

## 🔧 Переменные окружения
| Переменная                   | Описание                         | Пример                                |
| ---------------------------- | -------------------------------- | ------------------------------------- |
| PORT                         | Порт сервера                     | 3000                                  |
| API_PREFIX                   | Префикс для REST API             | /api                                  |
| MONGODB_URI                  | Строка подключения к MongoDB     | mongodb://localhost:27017/indium      |
| MONGODB_URI_TEST             | Тестовая база MongoDB            | mongodb://localhost:27017/indium_test |
| REDIS_URL                    | Строка подключения к Redis       | redis://localhost:6379                |
| JWT_SECRET                   | Секретный ключ для access токена | your-super-secret-key                 |
| JWT_REFRESH_SECRET           | Секрет для refresh токена        | your-refresh-secret                   |
| JWT_ACCESS_EXPIRES_IN        | Время жизни access токена        | 15m                                   |
| JWT_REFRESH_EXPIRES_IN       | Время жизни refresh токена       | 7d                                    |
| RATE_LIMIT_WINDOW_MS         | Окно rate limiting               | 60000                                 |
| RATE_LIMIT_MAX               | Лимит запросов за окно           | 100                                   |
| EMAIL_HOST                   | SMTP сервер                      | smtp.example.com                      |
| EMAIL_PORT                   | SMTP порт                        | 587                                   |
| EMAIL_SECURE                 | Использовать TLS                 | false                                 |
| EMAIL_USER                   | Email для отправки               | noreply@example.com                   |
| EMAIL_PASSWORD               | Пароль для SMTP                  | secret                                |
| EMAIL_FROM                   | Отправитель писем                | "Indium" <noreply@example.com>        |
| SMTP_TLS_REJECT_UNAUTHORIZED | Проверять TLS сертификаты        | false                                 |
| FILE_UPLOAD_MAX_SIZE_MB      | Максимальный размер загрузки     | 10                                    |
| OFFLINE_QUEUE_KEY            | Ключ Redis для оффлайн очереди   | offline:queue                         |

## 🚀 API Endpoints
| Метод  | Маршрут            | Защита          | Описание                       |
| ------ | ------------------ | --------------- | ------------------------------ |
| POST   | /api/auth/register | Public          | Регистрация пользователя       |
| POST   | /api/auth/login    | Public          | Аутентификация и получение JWT |
| POST   | /api/auth/refresh  | Public          | Обновление пары токенов        |
| POST   | /api/auth/logout   | JWT             | Инвалидация токенов            |
| GET    | /api/users/me      | JWT             | Профиль текущего пользователя  |
| PATCH  | /api/users/me      | JWT             | Обновление профиля             |
| GET    | /api/users         | JWT             | Список пользователей           |
| POST   | /api/files         | JWT + multipart | Загрузка файла                 |
| DELETE | /api/files/:id     | JWT             | Удаление файла                 |
| GET    | /api/health        | Public          | Проверка статуса сервера       |

## 🧪 Тестирование
```
npm test           # Запуск всех тестов
npm run test:watch # Режим наблюдения
```

## 📝 Скрипты
- `npm start` — Продакшен сервер
- `npm run dev` — Разработка с hot-reload
- `npm run build` — Сборка TypeScript
- `npm test` — Запуск тестов
- `npm run lint` — Проверка кода
- `npm run lint:fix` — Автофикс ESLint/Prettier
- `npm run format` — Форматирование кода по Prettier

## ⚙️ Дополнительно
- **Веб-сокеты:** Socket.io для реального времени (события `client:ping` ↔ `server:pong`, вещание уведомлений).
- **Оффлайн режим:** Задачи (email, уведомления) попадают в Redis очередь и обрабатываются cron-задачей при восстановлении соединения.
- **Логирование:** Winston пишет в консоль и файлы `logs/`.
- **Docker/Compose:** Готовые файлы для продакшен-сборки и локального окружения (API + MongoDB + Redis).
- **PM2:** `ecosystem.config.js` для деплоя в кластерном режиме.

## 📄 Лицензия
MIT License
