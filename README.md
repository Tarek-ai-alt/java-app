# java-app

Production-style Express.js application with Docker.

## Start with Docker Compose

```bash
docker compose up --build -d
```

Open:

```text
http://localhost:3000/api
```

Health check:

```text
http://localhost:3000/api/health
```

Users endpoint:

```text
http://localhost:3000/api/users
```

## View logs

```bash
docker compose logs -f
```

## Stop the application

```bash
docker compose down
```

## Build with Docker

```bash
docker build -t java-app:1.0 .
```

## Run with Docker

```bash
docker run -d --name java-app -p 3000:3000 java-app:1.0
```

## Run locally

```bash
npm install
npm run dev
```

## Run tests

```bash
npm test
```
