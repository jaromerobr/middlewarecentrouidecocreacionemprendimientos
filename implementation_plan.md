# Plan de Implementación: API REST Centro UIDE

Este plan describe los pasos técnicos para construir el backend del sistema utilizando **Fastify**, **Prisma ORM** y **MySQL 8.0**, basado en los requisitos del SRS.

## Goal Description
Crear un API REST robusta, tipada y escalable que sirva como backend para el "Centro UIDE de Apoyo y Co-creación". El sistema corregirá las deficiencias del modelo de datos original e implementará las nuevas funcionalidades de marketing y vitrina.

## User Review Required
> [!IMPORTANT]
> **Cambio de Paradigma:** Se pasará de un script SQL manual a un esquema gestionado por **Prisma ORM**. Esto implica que el archivo SQL original (`grupo21-6-2026.sql`) quedará obsoleto y la "fuente de la verdad" será `schema.prisma`.

> [!NOTE]
> **Base de Datos:** Se asume que el usuario tiene acceso a una instancia MySQL 8.0 local o remota. Se configurará el acceso vía variables de entorno (`.env`).

## Proposed Changes

### 1. Inicialización y Configuración del Proyecto
*   **Directorio:** `backend-uide`
*   **Stack:** Node.js (v22+ required for ES2025 features), TypeScript (v5.5+).
*   **Dependencias Clave:**
    *   `fastify`: Framework web.
    *   `@fastify/cors`: Para permitir peticiones desde el frontend.
    *   `prisma` & `@prisma/client`: ORM.
    *   `zod` & `fastify-type-provider-zod`: Para validación de esquemas.

### 2. Configuración ES2025 (Modern Standards)
Se configurará el proyecto para utilizar las últimas características del estándar ECMAScript 2025:
*   **Target:** `ESNext` en `tsconfig.json`.
*   **Features a utilizar:**
    *   **Set Methods:** `intersection`, `union`, `difference` para lógica de filtros y categorías.
    *   **Iterator Helpers:** `.map()`, `.filter()` directos en iteradores de Prisma.
    *   **Object.groupBy:** Para agrupar emprendimientos por categoría en el backend.
    *   **JSON Modules:** Importación nativa de config via `import ... with { type: 'json' }`.
    *   **Promise.withResolvers:** Para manejo avanzado de asincronía si es necesario.


#### [NEW] Estructura de Proyecto
```
backend-uide/
  ├── src/
  │   ├── plugins/       # Plugins de Fastify (Prisma, Swagger)
  │   ├── routes/        # Definición de endpoints
  │   ├── schemas/       # Esquemas de validación Zod
  │   ├── server.ts      # Punto de entrada
  │   └── app.ts         # Configuración de la App
  ├── prisma/
  │   └── schema.prisma  # Definición de BD
  ├── .env               # Variables de entorno
  └── package.json
```

### 2. Diseño de Base de Datos (Prisma Schema)
Se transformará el modelo SQL original y se añadirán las tablas faltantes.

#### [NEW] `prisma/schema.prisma`
Definición completa incluyendo:
*   **User/Role**: `User`, `Role`.
*   **Entrepreneurship**: `Entrepreneurship`, `Category`.
*   **Commercial (Nuevos)**:
    *   `Product`: Relacionado a Entrepreneurship.
    *   `SocialLink`: Enlaces a redes.
    *   `Review`: Calificaciones de usuarios.
    *   `Event`: Para campañas de marketing.
*   **Mentorship (Corregido)**: `Mentorship`, `Tutor`.

### 3. Implementación de API (Fastify)
*   **Plugin Prisma:** Implementación del patrón *Singleton* para `fastify.prisma`.
*   **Rutas Principales:**
    *   `GET /health`: Verificación de estado.
    *   `POST /users`: Registro básico.
    *   `GET /entrepreneurships`: Listado público (Vitrina).
    *   `POST /entrepreneurships`: Registro de negocio.

## Verification Plan

### Automated Tests
Se utilizarán scripts manuales y tests unitarios básicos para validar la conexión y los endpoints.
*   **Validación de Schema:** Ejecutar `npx prisma validate` para asegurar que el modelo es válido.
*   **Generación de Cliente:** Ejecutar `npx prisma generate` y verificar que no hay errores de tipos.
*   **Server Start:** `npm run dev` y verificar que el servidor levanta en puerto 3000.
*   **Health Check:** `curl http://localhost:3000/health` debe retornar `{"status":"ok"}`.

### Manual Verification
1.  **Conexión DB:** Verificar que Prisma puede conectar a la base de datos MySQL local (se pedirá al usuario credenciales si es necesario, o se simulará con SQLite si no hay DB disponible, pero el plan apunta a MySQL).
2.  **Creación de Tablas:** Ejecutar `npx prisma migrate dev` y verificar en la BD que las tablas se crearon correctamente (incluyendo `Products` y `Reviews`).
