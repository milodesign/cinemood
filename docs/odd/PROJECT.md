# PROJECT — CINEMOOD

**Lema:** *Find a film. Find a perspective.*

## 1. Descripción del proyecto

CINEMOOD es una aplicación web que recomienda películas en función del estado emocional que indica el usuario. A diferencia de un recomendador convencional basado solo en géneros o popularidad, cada recomendación busca aportar contexto y valor personal mediante cuatro componentes:

1. **Película compatible** con el estado emocional del usuario, seleccionada del catálogo propio.
2. **Explicación** clara de por qué esa película encaja con ese momento emocional.
3. **Enseñanza o reflexión significativa** vinculada a la obra.
4. **Pregunta introspectiva** dirigida al usuario.

## 2. Problema que busca resolver

Cuando una persona quiere ver una película acorde a cómo se siente, suele enfrentarse a catálogos extensos donde elegir resulta abrumador y las recomendaciones se limitan a algoritmos comerciales sin dimensión emocional ni reflexiva.

CINEMOOD propone una guía simple que une la selección cinematográfica con el autoconocimiento.

## 3. Objetivo principal

Construir un **MVP pequeño, comprensible y técnicamente defendible** como proyecto individual de bootcamp, siguiendo la metodología ODD: avanzar en pasos pequeños, verificando cada capa (base de datos, backend, frontend y despliegues) antes de añadir complejidad.

## 4. Funcionamiento general

1. El usuario accede a la aplicación e inicia sesión o se registra previamente.
2. Según su rol:
   - **USER:** indica su estado emocional y solicita una recomendación.
   - El backend consulta el catálogo de películas en PostgreSQL y selecciona una película compatible.
   - El backend solicita a un servicio de IA que genere la explicación, la enseñanza o reflexión y la pregunta introspectiva a partir de los datos reales de esa película. Si la IA falla, se devuelve una alternativa controlada.
   - El frontend muestra la película junto con los textos generados y permite solicitar otra recomendación o finalizar.
   - **ADMIN:** accede al panel de administración para gestionar el catálogo de películas.

## 5. Alcance del MVP

El MVP prioriza tener un flujo completo y estable de extremo a extremo antes que muchas pantallas o integraciones complejas:

- Despliegue real del frontend (Vercel), backend (Render) y base de datos (Supabase PostgreSQL).
- Registro e inicio de sesión obligatorios con contraseñas cifradas mediante `bcrypt` y sesiones con `JWT`.
- Separación de permisos entre `USER` y `ADMIN`.
- Catálogo de películas almacenado en tablas relacionales con Prisma.
- Sistema híbrido de recomendación emocional: selección desde el catálogo, enriquecimiento con IA y respaldo ante fallos de IA.
- Gestión básica del catálogo de películas por parte de `ADMIN` (añadir, consultar, editar y eliminar, implementada de forma incremental).

## 6. Roles de usuario

- **USER:**
  - Rol asignado automáticamente en todo registro público.
  - Puede iniciar sesión, indicar su estado emocional y recibir recomendaciones con explicación, reflexión y pregunta introspectiva.

- **ADMIN:**
  - Rol asignado únicamente mediante un mecanismo controlado (por ejemplo, semilla inicial o actualización controlada en la base de datos; nunca desde el formulario público de registro).
  - Puede gestionar el catálogo de películas (añadir, consultar, editar y eliminar).

## 7. Funcionalidades incluidas en el proyecto

- Registro de usuarios (con rol `USER`) e inicio de sesión.
- Selección del estado emocional por parte del usuario.
- Recomendación de películas compatibles desde el catálogo verificado.
- Generación mediante IA del motivo de la recomendación, la enseñanza o reflexión y la pregunta introspectiva.
- Respuesta alternativa controlada si el servicio de IA no está disponible.
- Panel y endpoints de administración para consultar, añadir, editar y eliminar películas.

## 8. Funcionalidades fuera del alcance inicial

Para mantener el proyecto viable y enfocado, quedan explícitamente fuera del MVP:

- Chat social entre usuarios o mensajería privada.
- Reproducción o *streaming* de películas.
- Comunidad, foros, comentarios públicos o sistema de seguidores.
- Chatbot conversacional de propósito general (la IA cumple un rol acotado al análisis de la película recomendada).
- Aplicaciones móviles nativas.

## 9. Evolución futura prevista

Una vez consolidado y verificado el núcleo relacional del MVP:

- **Adquisición de datos y scraping:** tras evaluar el uso de TMDB API frente a una estrategia de scraping desde fuentes permitidas, incorporar un flujo de obtención y enriquecimiento del catálogo mediante scraping como parte de los objetivos del proyecto.
- **Embeddings y `pgvector`:** habilitar la extensión `pgvector` dentro de la misma base de datos PostgreSQL en Supabase (no como base independiente) para almacenar vectores (*embeddings*) asociados a películas y emociones.
- **Búsqueda semántica:** utilizar dichos *embeddings* para mejorar la recuperación de películas compatibles por similitud semántica más allá de las etiquetas fijas iniciales.