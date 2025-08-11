# Entrega 1 - CRUD Usuarios + Autenticación/Autorización (Passport + JWT)

Estructura mínima incluida y ejemplos de uso.

Pasos para ejecutar:
1. Copiar `.env.example` a `.env` y completar variables (MONGO_URI, JWT_SECRET).
2. `npm install`
3. `npm run dev` o `npm start`

Rutas principales:
- POST /api/sessions/register  -> registrar usuario (body: first_name, last_name, email, age, password)
- POST /api/sessions/login     -> login (body: email, password) -> devuelve { token }
- GET  /api/sessions/current   -> devuelve datos del usuario autenticado (requiere Authorization: Bearer <token>)

Nota: El proyecto es un esqueleto preparado para la entrega. Incluye un modelo User con bcrypt.hashSync,
estrategias de Passport (local + jwt + 'current'), y middleware para proteger rutas con JWT.
