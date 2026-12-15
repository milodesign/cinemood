# CINEMOOD

**Find a film. Find a perspective.**

> **Estado actual del proyecto:** MVP funcional desplegado. Incluye registro e inicio de sesión con roles, gestión del catálogo para administradores, búsqueda de películas por estado de ánimo y recomendaciones con explicación, reflexión y pregunta generadas con IA (con respuesta alternativa si la IA no está disponible).

## Demo en producción

- **Aplicación (Vercel):** https://cinemood-phi-sepia.vercel.app/
- **API (Render):** https://cinemood-backend-plrn.onrender.com — comprobación de estado en [`/health`](https://cinemood-backend-plrn.onrender.com/health)

> El backend usa el plan gratuito de Render, que se suspende tras 15 minutos sin uso. La primera petición después de una pausa puede tardar hasta un minuto.

## Descripción

CINEMOOD es una aplicación web que recomienda películas según el estado emocional que indica el usuario.

Cada recomendación está pensada para incluir cuatro elementos:

1. Una película compatible del catálogo.
2. Una explicación de por qué se recomienda para ese estado emocional.
3. Una enseñanza o reflexión significativa.
4. Una pregunta introspectiva para el usuario.

## Objetivo

Ofrecer una experiencia sencilla y cuidada que conecte el cine con el autoconocimiento y la reflexión personal, manteniendo un MVP pequeño, comprensible y viable como proyecto individual de bootcamp.

## Funcionalidades implementadas

**Usuarios (`USER`)**
- Registro con inicio de sesión automático e inicio de sesión con email y contraseña.
- Búsqueda de películas por estado de ánimo: el usuario elige una emoción y recibe las películas compatibles del catálogo. Si no hay ninguna, la aplicación lo indica de forma controlada.
- Recomendación personalizada: una película del catálogo para esa emoción, con una explicación, una reflexión y una pregunta introspectiva generadas con IA. Se indica si el texto lo ha generado la IA, y se puede pedir otra recomendación.
- La sesión se mantiene al recargar la página.

**Administradores (`ADMIN`)**
- Gestión completa del catálogo: crear, consultar, editar y eliminar películas (con confirmación antes de borrar).

**Seguridad**
- Contraseñas guardadas como hash con `bcrypt`, nunca en texto plano.
- Autenticación con JWT y autorización por rol en el backend.
- El registro público siempre asigna el rol `USER`; el `ADMIN` solo se crea con el script de seed.
- Validación de todas las entradas en el backend y respuestas de error con códigos HTTP adecuados.
- Credenciales solo en variables de entorno; CORS limitado a los orígenes autorizados.

## Sistema híbrido de recomendaciones (arquitectura prevista)

1. El sistema parte de un catálogo propio de películas en una base de datos relacional, con información y etiquetas emocionales. ✅ *Implementado.*
2. Ante el estado emocional elegido por el usuario, el backend selecciona películas compatibles dentro del catálogo, evitando que la IA invente títulos inexistentes. ✅ *Implementado (búsqueda por emoción).*
3. A partir de la película seleccionada, una integración de inteligencia artificial elabora la explicación, la enseñanza o reflexión y la pregunta introspectiva. ✅ *Implementado (LangChain + Groq).*
4. Si el servicio de IA no responde, falla o tarda más de 15 segundos, la aplicación ofrece una respuesta alternativa controlada. ✅ *Implementado.*

## Roles de usuario

- **USER:** Usuario registrado que puede acceder al flujo de selección emocional y recibir recomendaciones. El registro es obligatorio antes de utilizar las recomendaciones y todo registro público asigna el rol USER.
- **ADMIN:** Administrador con acceso controlado (nunca mediante registro público) para añadir, consultar, editar y eliminar películas del catálogo.

## Stack tecnológico

- **Frontend:** React, TypeScript y Vite, con estilos en **Tailwind CSS 4** (paleta propia de CINEMOOD definida con `@theme`), desplegado en **Vercel**.
- **Backend:** Node.js 24, Express 5 y JavaScript con ES Modules, desplegado en **Render**.
- **Base de datos y ORM:** PostgreSQL en **Supabase** con **Prisma ORM 7**.
- **Autenticación:** JWT (`jsonwebtoken`) y `bcrypt`.
- **Inteligencia artificial:** LangChain (`@langchain/groq`) con modelos de **Groq** y respuesta estructurada validada con Zod. El modelo es configurable mediante la variable `GROQ_MODEL`.
- **Datos cinematográficos y fases posteriores:** evaluación de TMDB API frente a scraping y extensión `pgvector` en PostgreSQL para búsqueda semántica.
- **Control de versiones:** Git y GitHub.

## Arquitectura

El backend está organizado por capas; cada una tiene una única responsabilidad:

```
Petición HTTP
   │
   ▼
routes/        → qué URL y qué método llegan a qué función
middlewares/   → autenticación (JWT), autorización (rol) y manejo central de errores
controllers/   → leen la petición y devuelven la respuesta HTTP
services/      → lógica de negocio y reglas (validación, 404, 409…)
repositories/  → único acceso a los datos (Prisma / Supabase)
```

Las dependencias se inyectan desde `app.js` (composición de dependencias): el servicio recibe el repositorio en lugar de importarlo. Por eso existen dos repositorios intercambiables de películas, uno con Prisma y otro en memoria, y cambiar entre ellos solo requiere modificar una línea.

El frontend sigue la misma idea: un único cliente HTTP (`services/apiClient.ts`) que añade el token a todas las peticiones, hooks con la lógica de estado (`hooks/`) y componentes que solo se encargan de pintar (`components/`). La sesión se comparte con un Context de React.

Los estilos usan Tailwind CSS. Para no repetir clases, los elementos comunes están centralizados en `components/ui/`: un componente `Button` con variantes (`primary`, `secondary`, `danger`, `link`) y un archivo con las combinaciones de clases compartidas (paneles, tarjetas, campos de formulario). La interfaz es *responsive*, y el formulario de películas usa *container queries* para adaptarse al espacio en el que aparece.

### Endpoints de la API

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| `GET` | `/health` | Público | Estado del servidor |
| `POST` | `/api/auth/register` | Público | Crea un usuario con rol `USER` |
| `POST` | `/api/auth/login` | Público | Devuelve el token JWT y el usuario |
| `GET` | `/api/movies` | Público | Lista el catálogo |
| `GET` | `/api/movies/:id` | Público | Detalle de una película |
| `GET` | `/api/movies/emotions` | Sesión iniciada | Emociones disponibles en el catálogo |
| `GET` | `/api/movies/search?emotion=triste` | Sesión iniciada | Películas para una emoción |
| `GET` | `/api/recommendations?emotion=triste` | Sesión iniciada | Recomendación: película, explicación, reflexión y pregunta |
| `POST` | `/api/movies` | `ADMIN` | Crea una película |
| `PUT` | `/api/movies/:id` | `ADMIN` | Edita una película |
| `DELETE` | `/api/movies/:id` | `ADMIN` | Elimina una película |

Las rutas protegidas requieren la cabecera `Authorization: Bearer <token>`. Sin token o con un token no válido responden `401`; con un rol sin permiso, `403`.

## Puesta en marcha en local

**Requisitos:** Node.js 24 o superior y un proyecto de Supabase.

### Backend

```bash
cd backend
npm install
cp .env.example .env        # En PowerShell: Copy-Item .env.example .env
```

Rellena `backend/.env` siguiendo los comentarios de `.env.example` (conexiones de Supabase, `JWT_SECRET` y datos del administrador inicial). Después:

```bash
npx prisma migrate deploy   # crea las tablas en Supabase
npm run build               # genera el cliente de Prisma
npx prisma db seed          # películas de ejemplo y usuario ADMIN
npm run dev                 # http://localhost:3000
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env        # En PowerShell: Copy-Item .env.example .env
npm run dev                 # http://localhost:5173
```

## Despliegue

- **Backend en Render** (Web Service): directorio raíz `backend`, comando de build `npm install --include=dev && npm run build`, comando de inicio `npm start` y health check en `/health`. Variables de entorno: `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN` (URL del frontend, sin barra final) y, para la IA, `GROQ_API_KEY` y `GROQ_MODEL` (opcionales: sin ellas se usa la respuesta alternativa).
- **Frontend en Vercel:** directorio raíz `frontend`, preset Vite y variable `VITE_API_URL` con la URL del backend (sin barra final).
- Ambos servicios se vuelven a desplegar automáticamente con cada `git push` a `main`.

## Decisiones técnicas

- **Prisma ORM 7 en lugar de Prisma 8:** Prisma 8 todavía es una versión candidata (*release candidate*); se eligió la versión estable y documentada.
- **Emociones como lista en cada película (`String[]`):** solución provisional mientras se define la lista definitiva de emociones (DEC-01). La evolución prevista es una tabla `Emotion` relacionada.
- **Token en `localStorage`:** opción sencilla para el MVP. Es vulnerable a ataques XSS; la alternativa más segura sería una cookie `httpOnly`.
- **Una sola base de datos de Supabase** para desarrollo y producción, adecuada para el alcance del bootcamp.
- **La IA nunca elige la película:** el backend la selecciona del catálogo y la IA solo escribe sobre ella, a partir de su sinopsis. Así no puede inventar títulos.
- **LangChain sin LangGraph:** el flujo de la IA es lineal (prompt → modelo → respuesta estructurada); LangGraph tendría sentido si se añadieran pasos con decisiones o bucles.
- **Desarrollo por ramas:** cada funcionalidad grande (IA, estilos) se desarrolla en su propia rama y se fusiona con `main` solo cuando está terminada y probada.

## Próximos pasos

- Definir la lista de emociones y modelarla como tabla relacionada (DEC-01).
- Obtener datos de películas con TMDB API o scraping.
- Búsqueda semántica con `pgvector`.

## Documentación del proyecto

### Documentación ODD (`docs/odd/`)

- [PROJECT.md](docs/odd/PROJECT.md) — Visión, alcance del MVP, roles y evolución futura.
- [REQUIREMENTS.md](docs/odd/REQUIREMENTS.md) — Requisitos confirmados, seguridad y decisiones pendientes.
- [ARCHITECTURE.md](docs/odd/ARCHITECTURE.md) — Arquitectura del sistema, responsabilidades y despliegue.
- [TASKS.md](docs/odd/TASKS.md) — Plan de trabajo por fases pequeñas y verificables.

### Diagramas

- [Diagrama de flujo](docs/diagrama-flujo.png)
- [Diagrama de casos de uso](docs/casos-de-uso.png)

![Diagrama de flujo](docs/diagrama-flujo.png)

![Diagrama de casos de uso](docs/casos-de-uso.png)

## Autor

Proyecto desarrollado individualmente por Camilo Morales como proyecto del bootcamp de Web / Full Stack Development.
