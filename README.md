# Колесо вкусов тёмного улуна

Интерактивное веб-приложение: карта вкусов и ароматов тёмного улуна от сырья до дескрипторов с привязкой к химии и процессам обработки.

## Локальный запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:5173](http://localhost:5173).

## Сборка

```bash
npm run build
npm run preview   # предпросмотр production-сборки
```

## Деплой на Vercel

1. Залейте репозиторий на GitHub.
2. Зайдите на [vercel.com](https://vercel.com), войдите и нажмите **Add New Project**.
3. Импортируйте репозиторий — Vercel определит Vite и подставит команды сборки.
4. Нажмите **Deploy**.

Либо через CLI:

```bash
npm i -g vercel
vercel
```

Следуйте подсказкам и при необходимости укажите корень проекта (текущая папка).

## Стек

- React 18
- Vite 5
- Tailwind CSS
- Framer Motion
- Lucide React
