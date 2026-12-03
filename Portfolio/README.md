# Portfolio — Junior Frontend Developer

Персональный сайт-портфолио Frontend-разработчика. Содержит информацию о проектах, используемых технологиях и контактах.

[**Открыть Demo**](https://porfolio-beta-ten.vercel.app/)

## Возможности

- Адаптивный интерфейс для компьютеров, планшетов и мобильных устройств
- Презентация разработанных проектов
- Отображение используемых технологий
- Раздел с информацией о разработчике
- Контактные ссылки
- Плавные анимации и интерактивные эффекты

## Технологии

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Motion
- Lucide React
- React Icons

## Установка и запуск

Клонируйте репозиторий:

```bash
git clone https://github.com/MrLapaka/Porfolio.git
```

Перейдите в папку приложения:

```bash
cd Porfolio/Portfolio
```

Установите зависимости:

```bash
npm install
```

Запустите локальный сервер:

```bash
npm run dev
```

После запуска приложение будет доступно по адресу `http://localhost:5173/`.

## Доступные команды

| Команда           | Назначение                 |
| ----------------- | -------------------------- |
| `npm run dev`     | Запуск dev-сервера         |
| `npm run build`   | Production-сборка          |
| `npm run preview` | Просмотр production-сборки |
| `npm run lint`    | Проверка кода ESLint       |

## Структура проекта

```text
.
├── Portfolio/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── images/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── About/
│   │   │   ├── Contacts/
│   │   │   ├── Header/
│   │   │   ├── Hero/
│   │   │   ├── Projects/
│   │   │   └── Skills/
│   │   ├── data/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## Развёртывание

Проект опубликован на [Vercel](https://vercel.com/).
