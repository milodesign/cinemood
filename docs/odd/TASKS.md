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
- [ ] Estructura de carpetas frontend y backend.
- [ ] Configuración inicial del frontend.
- [ ] Configuración inicial del backend.
- [ ] Conexión con Supabase.
- [ ] Primer despliegue en Vercel y Render.

## 3. Fases de desarrollo

### Fase 1 — Documentación y planificación

- [x] Revisar la descripción y el alcance del proyecto.
- [x] Definir los requisitos funcionales y no funcionales.
- [x] Definir la arquitectura tecnológica.
- [x] Crear la hoja de ruta de desarrollo.
- [ ] Revisar y corregir los diagramas según las decisiones definitivas.

### Fase 2 — Preparación del entorno

- [ ] Crear la estructura inicial del proyecto.
- [ ] Configurar el frontend con React, TypeScript y Vite.
- [ ] Configurar el backend con Node.js y Express.
- [ ] Configurar JavaScript ES Modules en el backend.
- [ ] Instalar y organizar las dependencias necesarias.
- [ ] Crear los archivos `.env.example`.
- [ ] Comprobar que frontend y backend funcionan localmente.

### Fase 3 — Base de datos

- [ ] Crear y configurar el proyecto en Supabase.
- [ ] Configurar Prisma en el backend.
- [ ] Definir el modelo de usuarios.
- [ ] Definir los modelos de películas y emociones.
- [ ] Crear las relaciones necesarias.
- [ ] Ejecutar las primeras migraciones.
- [ ] Verificar la conexión entre backend y base de datos.

### Fase 4 — Autenticación y usuarios

- [ ] Implementar el registro de usuarios.
- [ ] Encriptar contraseñas con bcrypt.
- [ ] Implementar inicio de sesión.
- [ ] Implementar autenticación mediante JWT.
- [ ] Implementar autorización según los roles USER y ADMIN.
- [ ] Proteger las rutas privadas.
- [ ] Probar los flujos de autenticación.

### Fase 5 — Catálogo cinematográfico

- [ ] Definir la estructura de los datos de las películas.
- [ ] Investigar la fuente de información cinematográfica.
- [ ] Investigar las posibilidades de TMDB y scraping.
- [ ] Implementar la consulta y almacenamiento de películas.
- [ ] Asociar películas con emociones.
- [ ] Implementar la gestión del catálogo por parte del ADMIN.
- [ ] Probar las operaciones de gestión del catálogo.

### Fase 6 — Sistema de recomendaciones

- [ ] Definir las emociones disponibles para el usuario.
- [ ] Implementar la selección del estado emocional.
- [ ] Crear la lógica de búsqueda de películas compatibles.
- [ ] Implementar la selección de una película del catálogo.
- [ ] Integrar un proveedor de inteligencia artificial.
- [ ] Generar la explicación de la recomendación.
- [ ] Generar una enseñanza o reflexión.
- [ ] Generar una pregunta introspectiva.
- [ ] Implementar una respuesta alternativa si la IA no está disponible.
- [ ] Probar diferentes estados emocionales y resultados.

### Fase 7 — Integración y experiencia de usuario

- [ ] Conectar el frontend con el backend.
- [ ] Implementar las pantallas de registro e inicio de sesión.
- [ ] Implementar la interfaz de selección emocional.
- [ ] Implementar la pantalla de resultados.
- [ ] Implementar la interfaz de administración.
- [ ] Validar formularios y controlar errores.
- [ ] Revisar la experiencia en distintos tamaños de pantalla.

### Fase 8 — Inteligencia artificial avanzada y pgvector

- [ ] Investigar embeddings y búsqueda semántica.
- [ ] Habilitar pgvector en Supabase.
- [ ] Definir qué información se convertirá en embeddings.
- [ ] Implementar almacenamiento y consulta de vectores.
- [ ] Evaluar la utilidad de RAG para mejorar las recomendaciones.
- [ ] Comparar los resultados con el sistema inicial.

### Fase 9 — Pruebas y despliegue

- [ ] Probar los principales flujos de usuario.
- [ ] Comprobar permisos y seguridad.
- [ ] Verificar el funcionamiento del sistema ante errores.
- [ ] Configurar las variables de entorno de producción.
- [ ] Desplegar el backend en Render.
- [ ] Desplegar el frontend en Vercel.
- [ ] Verificar la comunicación entre ambos servicios.
- [ ] Actualizar la documentación final.

## 4. Reglas de trabajo

1. No implementar varias tareas importantes simultáneamente.
2. Analizar y planificar cada tarea antes de modificar archivos.
3. Revisar los cambios propuestos por Antigravity antes de aceptarlos.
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