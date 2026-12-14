# TASKS — CINEMOOD

## 1. Objetivo

Organizar el desarrollo de CINEMOOD en tareas pequeñas y verificables, siguiendo la metodología ODD.

Cada tarea debe analizarse, planificarse, implementarse, probarse y documentarse antes de comenzar la siguiente.

## 2. Estado actual del proyecto

- [x] Idea y alcance inicial definidos.
- [x] Diagrama de flujo creado.
- [x] Diagrama de casos de uso creado.
- [x] Repositorio GitHub creado.
- [x] Proyecto local conectado con GitHub.
- [x] Stack tecnológico definido.
- [x] Documentación inicial ODD preparada.
- [x] Estructura de carpetas frontend y backend.
- [x] Configuración inicial del frontend.
- [x] Configuración inicial del backend.
- [x] Conexión con Supabase.
- [x] Primer despliegue en Vercel y Render.

## 3. Fases de desarrollo

### Fase 1 — Documentación y planificación

- [x] Revisar la descripción y el alcance del proyecto.
- [x] Definir los requisitos funcionales y no funcionales.
- [x] Definir la arquitectura tecnológica.
- [x] Crear la hoja de ruta de desarrollo.
- [ ] Revisar y corregir los diagramas según las decisiones definitivas.

### Fase 2 — Preparación del entorno

- [x] Crear la estructura inicial del proyecto.
- [x] Configurar el frontend con React, TypeScript y Vite.
- [x] Configurar el backend con Node.js y Express.
- [x] Configurar JavaScript ES Modules en el backend.
- [x] Instalar y organizar las dependencias necesarias.
- [x] Crear los archivos `.env.example`.
- [x] Comprobar que frontend y backend funcionan localmente.

### Fase 3 — Base de datos

- [x] Crear y configurar el proyecto en Supabase.
- [x] Configurar Prisma en el backend.
- [x] Definir el modelo de usuarios.
- [x] Definir el modelo de películas (con las emociones como lista provisional).
- [ ] Definir el modelo de emociones como tabla relacionada (pendiente de DEC-01).
- [ ] Crear las relaciones necesarias.
- [x] Ejecutar las primeras migraciones.
- [x] Verificar la conexión entre backend y base de datos.

### Fase 4 — Autenticación y usuarios

- [x] Implementar el registro de usuarios.
- [x] Encriptar contraseñas con bcrypt.
- [x] Implementar inicio de sesión.
- [x] Implementar autenticación mediante JWT.
- [x] Implementar autorización según los roles USER y ADMIN.
- [x] Proteger las rutas privadas.
- [x] Probar los flujos de autenticación.
- [x] Crear el usuario ADMIN mediante un mecanismo controlado (script de seed).

### Fase 5 — Catálogo cinematográfico

- [x] Definir la estructura de los datos de las películas.
- [ ] Investigar la fuente de información cinematográfica.
- [ ] Investigar las posibilidades de TMDB y scraping.
- [x] Implementar la consulta y almacenamiento de películas.
- [x] Asociar películas con emociones (provisionalmente como lista de etiquetas).
- [x] Implementar la gestión del catálogo por parte del ADMIN.
- [x] Probar las operaciones de gestión del catálogo.

### Fase 6 — Sistema de recomendaciones

- [ ] Definir las emociones disponibles para el usuario (hoy se obtienen del catálogo; lista definitiva pendiente de DEC-01).
- [x] Implementar la selección del estado emocional.
- [x] Crear la lógica de búsqueda de películas compatibles.
- [x] Implementar la selección de una película del catálogo.
- [x] Integrar un proveedor de inteligencia artificial (Groq mediante LangChain).
- [x] Generar la explicación de la recomendación.
- [x] Generar una enseñanza o reflexión.
- [x] Generar una pregunta introspectiva.
- [x] Implementar una respuesta alternativa si la IA no está disponible.
- [x] Probar diferentes estados emocionales y resultados.

### Fase 7 — Integración y experiencia de usuario

- [x] Conectar el frontend con el backend.
- [x] Implementar las pantallas de registro e inicio de sesión.
- [x] Implementar la interfaz de selección emocional.
- [x] Implementar la pantalla de resultados.
- [x] Implementar la interfaz de administración.
- [x] Validar formularios y controlar errores.
- [ ] Revisar la experiencia en distintos tamaños de pantalla.
- [ ] Aplicar un framework de estilos (Tailwind CSS o Bootstrap, recomendación del profesor).

### Fase 8 — Inteligencia artificial avanzada y pgvector

- [ ] Investigar embeddings y búsqueda semántica.
- [ ] Habilitar pgvector en Supabase.
- [ ] Definir qué información se convertirá en embeddings.
- [ ] Implementar almacenamiento y consulta de vectores.
- [ ] Evaluar la utilidad de RAG para mejorar las recomendaciones.
- [ ] Comparar los resultados con el sistema inicial.

### Fase 9 — Pruebas y despliegue

- [x] Probar los principales flujos de usuario.
- [x] Comprobar permisos y seguridad.
- [x] Verificar el funcionamiento del sistema ante errores.
- [x] Configurar las variables de entorno de producción.
- [x] Desplegar el backend en Render.
- [x] Desplegar el frontend en Vercel.
- [x] Verificar la comunicación entre ambos servicios.
- [ ] Actualizar la documentación final (README actualizado con el estado del MVP; revisar el resto al cerrar el proyecto).

## 4. Reglas de trabajo

1. No implementar varias tareas importantes simultáneamente.
2. Analizar y planificar cada tarea antes de modificar archivos.
3. Revisar y entender cada cambio antes de aceptarlo.
4. Ejecutar pruebas después de cada implementación.
5. No avanzar si la tarea actual presenta errores pendientes.
6. Mantener la documentación actualizada.
7. Evitar funcionalidades que no formen parte del alcance aprobado del proyecto.

## 5. Criterio de finalización

Una tarea se considera terminada cuando:

- Su implementación cumple el objetivo definido.
- Los cambios han sido revisados.
- Las pruebas correspondientes han sido ejecutadas.
- No existen errores pendientes relacionados con esa tarea.
- La documentación se ha actualizado cuando corresponde.