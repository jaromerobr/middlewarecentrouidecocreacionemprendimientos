# Reporte de Validación: Entrevista vs Modelo de Datos

**Fecha:** 2026-01-07
**Documentos Analizados:**
- `entrevista.txt`
- `grupo21-6-2026.sql`

Este reporte detalla la alineación entre los requerimientos expresados en la entrevista y el modelo de base de datos implementado en SQL.

## 1. Coincidencias con la Entrevista
Elementos del modelo de datos que reflejan correctamente los puntos discutidos.

*   **Gestión de Usuarios y Roles:**
    *   *Entrevista:* Se menciona la interacción de administradores, emprendedores (estudiantes) y mentores.
    *   *Modelo SQL:* Existen tablas `usuarios`, `roles` y se referencia a `tutores`. Esto cubre la base de actores del sistema.
*   **Registro de Emprendimientos:**
    *   *Entrevista:* El núcleo del sistema es centralizar información de emprendimientos.
    *   *Modelo SQL:* Existe la tabla `emprendimientos` con relación al emprendedor (`id_emprendedor`) y categoría.
*   **Categorización:**
    *   *Entrevista:* Se sugiere clasificar por "rubros" (artesanías, deportes, etc.) en lugar de niveles de madurez.
    *   *Modelo SQL:* La tabla `categoria` permite esta clasificación flexible.
*   **Mentorías y Asesorías:**
    *   *Entrevista:* Se enfatiza el acompañamiento y asesoría.
    *   *Modelo SQL:* La tabla `mentorias` permite registrar sesiones con fecha, tema, tutor y emprendedor.
*   **Especialidades y Colaboradores:**
    *   *Entrevista:* Se menciona conectar con servicios complementarios (legales, financieros, marketing).
    *   *Modelo SQL:* Las tablas `especialidad` y `colaboradores` parecen diseñadas para este propósito.

## 2. Lo que No Coincide (Discrepancias Técnicas)
Elementos presentes en el SQL que presentan problemas técnicos o estructurales respecto a lo esperado.

*   **Tabla de Tutores Faltante:**
    *   La tabla `mentorias` tiene una llave foránea que referencia a `centro_cocreacion.tutores`, pero la definición `CREATE TABLE ... tutores` **no existe** en el archivo SQL proporcionado. Esto generará un error de ejecución.
*   **Estructura de la Tabla `estado`:**
    *   La tabla `estado` tiene columnas `creación`, `revisión`, `publicación`. Esto parece describir *fases* como columnas en lugar de definir estados posibles (e.g., 'Activo', 'Inactivo', 'Pendiente') en filas. Esto contradice la necesidad de identificar simplemente si un emprendimiento está "activo, estancado o finalizado" de manera escalable.
*   **Nombres de Tablas y Columnas (Estándares):**
    *   Uso de caracteres especiales y espacios en nombres de tablas y columnas (ej. `Autenticación`, `id auth`). Esto es una mala práctica técnica que dificultará el desarrollo del backend, aunque conceptualmente intenta cubrir la seguridad.

## 3. Lo que No Coincide pero Debería (Faltantes Críticos)
Requerimientos explícitos de la entrevista que están ausentes en el modelo de datos.

*   **Catálogo de Productos:**
    *   *Requerimiento:* La entrevista se enfoca mucho en "productos" (chocolates, venta, catálogo, fotos, descripción).
    *   *Faltante:* No existe una tabla `productos`. La tabla `emprendimientos` no es suficiente, ya que un emprendimiento puede tener múltiples productos. Falta la entidad `productos` vinculada a `emprendimientos`.
*   **Reseñas y Calificaciones:**
    *   *Requerimiento:* Se solicitó explícitamente funcionalidad para "puntuar, calificar, dejar una reseña" para dar seguridad al comprador.
    *   *Faltante:* No hay tablas de `reviews`, `calificaciones` o `comentarios`.
*   **Promociones y Eventos (Dinamismo):**
    *   *Requerimiento:* Para que la plataforma no muera, se necesitan "promociones", "cupones", "eventos", "Cyber Mondays".
    *   *Faltante:* No existen tablas para gestionar `eventos`, `promociones` o `campañas`.
*   **Enlaces a Redes Sociales y Contacto:**
    *   *Requerimiento:* Se enfatizó en linkear a "sus propios espacios digitales" y mostrar "dónde comprar".
    *   *Faltante:* La tabla `emprendimientos` carece de campos específicos para URLs de redes sociales (Instagram, WhatsApp, Website), fundamentales para la visibilidad solicitada.
*   **Recursos Educativos / Guías:**
    *   *Requerimiento:* Sección de "qué debo hacer para constituir mi negocio" (trámites, guías).
    *   *Faltante:* No hay una estructura para gestionar contenido estático o artículos educativos (`recursos`, `articulos`).

## Resumen
El modelo de datos actual couvre la *estructura administrativa básica* (usuarios, roles, emprendimientos generales), pero **falla en soportar la capa comercial y de interacción** que fue el foco principal de la entrevista (productos, promociones, reseñas, redes sociales). El modelo necesita ser expandido significativamente para cumplir con la visión de "vitrina" y "startup" mencionada.
