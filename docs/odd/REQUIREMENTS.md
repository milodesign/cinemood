# REQUIREMENTS — CINEMOOD

Este documento recoge los requisitos del sistema, diferenciando entre los aspectos ya confirmados para el proyecto y las decisiones pendientes que se resolverán antes de implementar las fases correspondientes.

## 1. Requisitos confirmados

### 1.1. Autenticación, registro y roles

- **REQ-AUTH-01:** El registro e inicio de sesión son obligatorios antes de acceder a las recomendaciones de películas.
- **REQ-AUTH-02:** El registro público debe asignar siempre el rol `USER`.
- **REQ-AUTH-03:** El sistema debe impedir que un usuario se asigne el rol `ADMIN` desde el registro público. La creación o promoción de un `ADMIN` se realizará únicamente mediante un mecanismo controlado.
- **REQ-AUTH-04:** Las contraseñas deben almacenarse cifradas mediante un hash usando `bcrypt`, nunca en texto plano.
- **REQ-AUTH-05:** La autenticación de sesiones y peticiones protegidas debe realizarse mediante `JWT` (JSON Web Tokens).

### 1.2. Permisos por rol (`USER` y `ADMIN`)

- **REQ-ROL-01 (`USER`):** Un usuario autenticado con rol `USER` puede seleccionar su estado emocional, recibir recomendaciones de películas, consultar la información de la película recomendada y solicitar una nueva recomendación.
- **REQ-ROL-02 (`ADMIN`):** Un usuario autenticado con rol `ADMIN` puede acceder a la gestión del catálogo para consultar, añadir, editar y eliminar películas.
- **REQ-ROL-03:** Las rutas administrativas deben verificar tanto la validez del token JWT como que el rol del usuario sea `ADMIN`.

### 1.3. Catálogo cinematográfico

- **REQ-CAT-01:** El catálogo de películas debe almacenarse en tablas relacionales de PostgreSQL (Supabase) gestionadas mediante Prisma ORM.
- **REQ-CAT-02:** Cada película del catálogo debe contar con información fiable y etiquetas o atributos que permitan relacionarla con estados emocionales.
- **REQ-CAT-03:** El mantenimiento del catálogo (añadir, consultar, editar y eliminar) podrá dividirse en tareas pequeñas e incrementales.
- **REQ-CAT-04:** Se debe evaluar la obtención de datos mediante TMDB API y compararla con una estrategia de scraping desde fuentes permitidas. El scraping forma parte de los objetivos del proyecto.

### 1.4. Sistema de recomendaciones (enfoque híbrido)

- **REQ-REC-01:** El sistema de recomendación debe ser híbrido: primero selecciona películas compatibles desde el catálogo propio en la base de datos y después utiliza la IA para contextualizar la recomendación.
- **REQ-REC-02:** Toda recomendación entregada al usuario debe incluir obligatoriamente:
  1. Una película compatible existente en el catálogo.
  2. Una explicación de por qué se propone para el estado emocional indicado.
  3. Una enseñanza o reflexión significativa.
  4. Una pregunta introspectiva para el usuario.
- **REQ-REC-03:** El sistema debe evitar que la IA invente títulos o recomiende películas que no existan en el catálogo de CINEMOOD.
- **REQ-REC-04:** Si no existen películas compatibles para la emoción solicitada, la aplicación debe responder de forma controlada informando al usuario y cubriendo la rama correspondiente del diagrama de flujo.

### 1.5. Integración con Inteligencia Artificial

- **REQ-IA-01:** La IA se utilizará únicamente para redactar la explicación, la enseñanza o reflexión y la pregunta introspectiva a partir de la película seleccionada y la emoción del usuario.
- **REQ-IA-02:** Si el proveedor de IA falla, supera el tiempo de espera o no responde, el backend debe devolver una respuesta alternativa controlada (*fallback*), como una reflexión o plantilla de respaldo, para que la experiencia no se interrumpa.

### 1.6. Requisitos no funcionales y de seguridad básicos

- **REQ-SEC-01:** Todas las claves y credenciales (`DATABASE_URL`, secretos JWT, claves de IA, etc.) deben gestionarse mediante variables de entorno (`.env`) y nunca subirse al repositorio Git.
- **REQ-SEC-02:** El backend debe validar las entradas de usuario (campos obligatorios en registro, login, emoción y gestión de películas) y devolver códigos de estado HTTP adecuados.
- **REQ-SEC-03:** El backend debe configurar CORS de forma explícita para permitir peticiones desde el frontend autorizado.
- **REQ-NF-01:** El código y la estructura deben mantenerse sencillos, legibles y organizados para un proyecto individual de bootcamp.
- **REQ-NF-02:** El proyecto debe desplegarse en la arquitectura prevista: frontend en Vercel, backend en Render y base de datos en Supabase.
- **REQ-NF-03:** La extensión `pgvector` y los *embeddings* se implementarán en una fase posterior, sin bloquear el núcleo funcional del MVP.

## 2. Criterios de aceptación generales del MVP

1. Un visitante no autenticado no puede obtener recomendaciones hasta registrarse e iniciar sesión.
2. Un usuario registrado obtiene por defecto el rol `USER` y no puede acceder a las acciones exclusivas de `ADMIN`.
3. Un usuario `USER` autenticado puede indicar su estado emocional y recibir una recomendación perteneciente al catálogo real con explicación, enseñanza o reflexión y pregunta introspectiva.
4. Si la IA no está disponible, el sistema sigue respondiendo con una alternativa controlada sin lanzar errores no capturados al usuario.
5. Un usuario `ADMIN` autenticado puede gestionar películas del catálogo (añadir, consultar, editar y eliminar).
6. El frontend en Vercel se comunica correctamente con la API en Render, y esta consulta y persiste datos en PostgreSQL de Supabase.

## 3. Decisiones pendientes

Los siguientes puntos quedan pendientes de análisis y decisión explícita antes de su implementación:

| ID | Tema pendiente | Qué falta por definir |
|---|---|---|
| **DEC-01** | Lista definitiva de emociones | Definir el catálogo exacto de estados emocionales disponibles para el usuario y si serán solo opciones predefinidas o incluirán entrada de texto en fases futuras. |
| **DEC-02** | Fuente de datos cinematográficos | Elegir la fuente definitiva para poblar el catálogo inicial de películas. |
| **DEC-03** | Evaluación TMDB API frente a scraping | Comparar condiciones de uso, límites y viabilidad legal y técnica entre TMDB API y scraping de fuentes permitidas, y definir en qué fase entra el scraping. |
| **DEC-04** | Caso de uso ambiguo en el diagrama | Aclarar el significado exacto de «Solicitar información de películas» en `docs/casos-de-uso.png` y si difiere de «Consultar información de película» o «Consultar películas». |
| **DEC-05** | Proveedor de IA | Elegir qué API o modelo de inteligencia artificial se integrará en el backend, considerando costes, límites gratuitos y formato de respuesta. |