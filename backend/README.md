# MongoDB - Proyecto Node.js

Documento de referencia para el proyecto.

## Resumen
Pequeña API/servicio Node.js con estructura TypeScript. Incluye conexión a MongoDB, rutas, modelos y utilidades de autenticación.

## Requisitos
- Node.js 18+ (o LTS compatible)
- npm (o yarn)
- Una instancia de MongoDB (local o Atlas)

## Instalación
1. Clona el repositorio.
2. Instala dependencias:

```bash
npm install
```

## Variables de entorno
Crear un archivo `.env` en la raíz o configurar las variables en el entorno:

- `MONGODB_URI` — URL de conexión a MongoDB (ej. mongodb://localhost:27017/mi-db)
- `PORT` — Puerto en que corre el servidor (por defecto 3000)

## Scripts útiles
- `npm run dev` — Ejecuta en modo desarrollo (hot-reload si está configurado).
- `npm run build` — Compila TypeScript a JavaScript.
- `npm start` — Ejecuta la versión compilada.

Ejemplo:

```bash
npm run dev
```

## Estructura del proyecto

- `src/` — Código fuente TypeScript
  - `index.ts` — Punto de entrada (inicialización)
  - `server.ts` — Configuración del servidor
  - `router.ts` — Definición de rutas
  - `config/db.ts` — Conexión a MongoDB
  - `handlers/` — Controladores/handlers de rutas
  - `models/` — Modelos Mongoose (ej. `User.ts`)
  - `utils/` — Utilidades (ej. `auth.ts`)

## Endpoints principales (ejemplos)
- Revisa `src/router.ts` para la lista completa de rutas y métodos HTTP.
- Los handlers principales se encuentran en `src/handlers`.

## Modelos y autenticación
- El modelo `User` está en `src/models/User.ts`.
- Las utilidades de autenticación (por ejemplo JWT) están en `src/utils/auth.ts`.

## Desarrollo y pruebas
- Arranca el servidor en modo desarrollo:

```bash
npm run dev
```

- Para ejecutar pruebas (si existen) agrega un script `test` y ejecuta:

```bash
npm test
```

## Contribuir
- Abrir un issue para discutir cambios.
- Enviar pull requests claros y con descripciones.

## Licencia
Añade aquí la licencia del proyecto (MIT, Apache-2.0, etc.) según corresponda.

---

Si quieres, puedo añadir ejemplos de endpoints (GET/POST), o un archivo `.env.example` con variables sugeridas.
