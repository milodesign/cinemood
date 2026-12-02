# AGENTS.md — Reglas para el agente de IA en CINEMOOD

Estas reglas aplican a cualquier agente de IA (Antigravity, Claude, Cursor, etc.) que trabaje en este repositorio.
Son obligatorias y tienen prioridad sobre cualquier atajo.

## 1. Contexto

- Proyecto individual de bootcamp. El desarrollador está aprendiendo: **tiene que entender cada cambio**.
- Antes de proponer nada, lee `docs/odd/TASKS.md`, `docs/odd/ARCHITECTURE.md` y `docs/odd/REQUIREMENTS.md`.
- Stack: React + TypeScript + Vite (`frontend/`), Node.js + Express + JavaScript ES Modules (`backend/`), PostgreSQL (Supabase) + Prisma, JWT + bcrypt.
- Responde y explica en **español**. Identificadores de código (variables, funciones, archivos) en **inglés**. Mensajes al usuario final en español.

## 2. Un paso a la vez (regla principal)

Cada paso sigue siempre este ciclo y **nunca** se encadenan pasos:

1. **Explicar** en 2-4 frases qué se va a hacer y por qué (qué principio aplica: SOLID, DRY…).
2. **Listar** los archivos que se van a crear o modificar. Máximo 1-3 archivos por paso.
3. **Implementar** solo eso. Nada extra "ya que estamos".
4. **Indicar cómo probarlo**: comando exacto y resultado esperado (por ejemplo, `curl`, petición en Thunder Client/Postman o qué ver en el navegador).
5. **Proponer el mensaje de commit** (Conventional Commits).
6. **DETENERSE** y esperar a que el desarrollador confirme "funciona, siguiente". No avanzar sin esa confirmación.

Además:

- No instalar dependencias sin decir cuál, para qué y esperar aprobación.
- No borrar ni reescribir archivos completos que ya funcionan; cambios mínimos.
- Si algo falla, se arregla antes de seguir. No se acumulan errores.
- Si una petición es ambigua, preguntar antes de escribir código.

## 3. SOLID aplicado a este proyecto

- **S — Responsabilidad única:** cada archivo/función hace una sola cosa.
  - Backend por capas: `routes` (URLs) → `controllers` (HTTP: leer `req`, responder `res`) → `services` (lógica de negocio) → `repositories` (acceso a datos).
  - Un controlador nunca habla con la base de datos. Un servicio nunca toca `req`/`res`.
- **O — Abierto/cerrado:** añadir funcionalidad creando módulos nuevos, no modificando los que ya funcionan.
- **L — Sustitución de Liskov:** cualquier implementación de un repositorio (en memoria, Prisma) debe poder usarse en lugar de otra sin cambiar el servicio.
- **I — Segregación de interfaces:** módulos pequeños que exponen solo lo que se necesita (p. ej. `userRepository.findByEmail`, no un "objeto dios").
- **D — Inversión de dependencias:** los servicios reciben sus dependencias (repositorio, helpers de token) en lugar de importarlas a fuego, para poder cambiarlas y probarlas.

## 4. DRY

- Configuración en un solo sitio (`backend/src/config/`): nada de leer `process.env` repartido por el código.
- Manejo de errores centralizado en un middleware; los controladores no repiten `try/catch` con la misma respuesta.
- Validaciones reutilizables. En el frontend, las llamadas HTTP pasan por un único cliente (`src/services/api.ts`).
- Si un bloque de código aparece dos veces, se extrae a una función.

## 5. Clean code y buenas prácticas

- Nombres descriptivos y en inglés (`findUserByEmail`, no `getData` ni `fn1`).
- Funciones cortas (orientativo: < 20 líneas) y con un solo nivel de abstracción.
- Sin números ni textos mágicos: constantes con nombre.
- `async/await` siempre, con manejo de errores.
- Sin `console.log` de depuración ni código comentado en los commits.
- Comentarios solo para explicar el **porqué**, no el qué.
- Frontend: componentes pequeños, tipos TypeScript explícitos para props y respuestas de la API, sin `any`.
- Códigos HTTP correctos (200, 201, 400, 401, 403, 404, 500) y respuestas JSON con forma consistente.

## 6. Seguridad (no negociable)

- Nunca escribir secretos en el código. Todo en `.env` (ignorado por Git) y documentado en `.env.example`.
- Contraseñas siempre con `bcrypt`; nunca se guardan ni se devuelven en texto plano.
- El login responde con el mismo mensaje genérico si falla el email o la contraseña.
- Las respuestas nunca incluyen el hash de la contraseña.
- El registro público siempre asigna el rol `USER`.

## 7. Git

- Un commit por paso terminado y probado.
- Formato Conventional Commits: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`.
- Actualizar `docs/odd/TASKS.md` cuando se complete una tarea.
