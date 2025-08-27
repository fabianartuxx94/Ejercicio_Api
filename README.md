
# Node Auth API

API de autenticación (registro y login) construida con Node.js, Express y MongoDB.

## Requisitos
- Node.js y npm
- MongoDB Community Server y MongoDB Compass
- Postman (para pruebas)
- Git (opcional, para versionamiento)

## Instalación
```bash
# 1) Instala dependencias (ejecuta dentro del proyecto)
npm install express mongoose bcryptjs jsonwebtoken express-validator dotenv cors
npm install -D nodemon
```

## Ejecución
```bash
# Copia .env.example a .env y ajusta valores
cp .env.example .env   # Linux/macOS
# o en Windows: copia manualmente el archivo

# Inicia MongoDB (varía según SO). Asegúrate de que el puerto 27017 esté disponible.
# Ejecuta la API en modo desarrollo
npm run dev
```
Visita: `http://localhost:4000/api/health`

## Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`

### Registro
Body (JSON):
```json
{ "name": "Alice", "email": "alice@example.com", "password": "Secret123*" }
```

### Login
Body (JSON):
```json
{ "email": "alice@example.com", "password": "Secret123*" }
```

## Postman
Importa `postman_collection.json` para probar rápidamente.

## Licencia
MIT
