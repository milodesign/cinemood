# ARCHITECTURE — CINEMOOD

Este documento describe la arquitectura técnica prevista para CINEMOOD, diferenciando los componentes confirmados de los aspectos pendientes que se definirán en fases posteriores.

## 1. Stack tecnológico confirmado

| Capa | Tecnología confirmada |
|---|---|
| **Frontend** | React + TypeScript + Vite |
| **Backend** | Node.js + Express + JavaScript con ES Modules (`import` / `export`) |
| **Base de datos** | PostgreSQL alojado en Supabase |
| **ORM** | Prisma ORM |
| **Autenticación y seguridad** | JWT (JSON Web Tokens) + `bcrypt` |
| **Búsqueda vectorial (fase posterior)** | `pgvector` como extensión de PostgreSQL en Supabase |
| **Despliegue frontend** | Vercel |
| **Despliegue backend** | Render |
| **Control de versiones** | Git + GitHub |

## 2. Arquitectura general y flujo de comunicación

La aplicación sigue una arquitectura cliente-servidor desacoplada en dos aplicaciones dentro del mismo repositorio:

```text
React (Vercel)
      |
      v
API Express (Render)
      |
      v
Prisma ORM
      |
      v
PostgreSQL (Supabase)
```

### Flujo de una petición típica

1. El usuario interactúa con la interfaz web construida en **React**, servida desde **Vercel**.
2. El frontend realiza peticiones HTTP/HTTPS en formato JSON hacia la **API REST en Express**, alojada en **Render**, enviando el token `JWT` cuando el endpoint requiere autenticación.
3. El backend valida la petición, verifica permisos (`USER` / `ADMIN`) y consulta o modifica los datos usando **Prisma ORM**.
4. **Prisma** ejecuta las operaciones SQL contra **PostgreSQL en Supabase**.
5. En el flujo de recomendaciones, una vez seleccionada una película compatible desde PostgreSQL, el backend invoca el servicio de **IA** (proveedor pendiente de elección) para generar la explicación, enseñanza o reflexión y pregunta introspectiva. Si la IA falla, aplica una respuesta alternativa controlada.

## 3. Responsabilidades por capa

### 3.1. Frontend (`frontend/`)

- Construir la interfaz de usuario con **React + TypeScript + Vite**.
- Gestionar vistas de registro, inicio de sesión, selección del estado emocional, visualización de la recomendación (película, motivo, enseñanza y pregunta introspectiva) y panel de administración para `ADMIN`.
- Almacenar y enviar el token JWT en las peticiones protegidas. El mecanismo de almacenamiento se concretará durante la fase de autenticación.
- Consumir exclusivamente la API del backend mediante la variable de entorno configurada (por ejemplo, `VITE_API_URL`).
- No conectarse directamente a Prisma ni exponer secretos de servidor o claves de IA.

### 3.2. Backend (`backend/`)

- Exponer una API REST en **Node.js + Express**, usando sintaxis **ES Modules** (`"type": "module"` en `package.json`).
- Centralizar toda la lógica de negocio:
  - Registro (`bcrypt` y asignación forzada del rol `USER`) e inicio de sesión (emisión de `JWT`).
  - Middlewares de autenticación y autorización por rol (`USER` / `ADMIN`).
  - Gestión del catálogo de películas en PostgreSQL mediante Prisma.
  - Lógica híbrida de recomendación y comunicación con el servicio de IA, incluyendo el mecanismo de respaldo (*fallback*).
- Proteger el acceso mediante CORS configurado para el dominio autorizado del frontend.

### 3.3. Base de datos y ORM (Supabase + Prisma)

- **Supabase PostgreSQL** actúa como única base de datos relacional del sistema (usuarios, películas, etiquetas emocionales y relaciones necesarias).
- **Prisma ORM** define el esquema (`schema.prisma`), gestiona migraciones y proporciona consultas estructuradas desde Express.
- **Uso futuro de `pgvector`:** `pgvector` se habilitará como una extensión dentro del mismo PostgreSQL de Supabase, no como una base de datos separada. Las películas seguirán almacenándose en tablas relacionales y los *embeddings* se añadirán posteriormente para búsqueda semántica y recuperación de información.

## 4. Integraciones previstas (pendientes de definición técnica)

| Componente | Estado | Papel en la arquitectura |
|---|---|---|
| **Proveedor de IA** | **PENDIENTE** | Servicio externo consumido únicamente desde el backend para generar explicación, enseñanza o reflexión y pregunta introspectiva a partir de la película ya seleccionada del catálogo. |
| **Fuente de datos / Scraping** | **PENDIENTE de evaluación** | Se evaluará TMDB API frente a una estrategia de scraping desde fuentes permitidas. El scraping forma parte de los objetivos del proyecto para poblar y enriquecer el catálogo mediante procesos controlados en backend o scripts. |
| **Embeddings y `pgvector`** | **Fase posterior** | Generación de vectores a partir de la descripción y temática de las películas, y consultas por similitud vectorial en PostgreSQL para complementar la selección por etiquetas emocionales. |

## 5. Estrategia de despliegue

El repositorio alojará `frontend/` y `backend/` por separado para facilitar despliegues independientes desde GitHub.

### Vercel (frontend)

- **Root Directory:** `frontend`.
- Construcción con Vite (`dist/`).
- Variable de entorno pública apuntando a la URL del backend en Render.

### Render (backend)

- **Root Directory:** `backend`.
- Servicio web (*Web Service*) de Node.js.
- Variables de entorno privadas para `DATABASE_URL` (Supabase) y `CORS_ORIGIN` (URL autorizada del frontend).

### Supabase (base de datos)

- Instancia gestionada de PostgreSQL accesible desde el backend y desde el entorno local de desarrollo mediante variables de entorno (`.env`).

## 6. Estructura de carpetas prevista (aún no creada)

```text
02_cinemood/
├── .gitignore
├── README.md
├── docs/
│   ├── casos-de-uso.png
│   ├── diagrama-flujo.png
│   └── odd/
│       ├── PROJECT.md
│       ├── REQUIREMENTS.md
│       ├── ARCHITECTURE.md
│       └── TASKS.md
├── frontend/                 # Se creará en su fase correspondiente
│   ├── .env.example
│   ├── package.json
│   └── src/
└── backend/                  # Se creará en su fase correspondiente
    ├── .env.example
    ├── package.json
    ├── prisma/
    └── src/
```

