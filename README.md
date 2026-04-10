# fidar-vpn-web

Минимальный landing page для `fidar-vpn.ru`.

## Stack
- Next.js 16
- React 19
- Tailwind CSS 4
- Docker standalone deploy

## Команды
```bash
yarn
yarn dev
yarn lint
yarn build
```

## Deploy
Схема деплоя повторяет `church-nadezhda`:
- `Dockerfile` собирает standalone Next build
- `docker-compose.yml` поднимает приложение на `3005`
