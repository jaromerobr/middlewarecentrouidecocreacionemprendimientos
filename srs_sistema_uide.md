# Especificación de Requisitos de Software (SRS)
## Sistema de Apoyo y Co-creación de Emprendimientos UIDE

**Versión:** 1.0
**Fecha:** 2026-01-07

---

## 1. Introducción

### 1.1 Propósito
El propósito de este documento es definir los requisitos funcionales y no funcionales para el sistema web del "Centro UIDE de Apoyo y Co-creación para Emprendimientos". Este sistema busca centralizar, organizar y dar visibilidad a los emprendimientos de la comunidad universitaria, facilitando la gestión administrativa, el marketing y la conexión comercial.

### 1.2 Alcance
El sistema funcionará como un ecosistema digital que conecta a:
*   **Emprendedores (Estudiantes):** Para registrar, gestionar y aprender a potenciar sus negocios.
*   **Administradores/Tutores:** Para brindar mentoría y seguimiento.
*   **Marketing UIDE:** Para impulsar y promocionar los emprendimientos.
*   **Público en General:** Para descubrir y contactar emprendimientos (Vitrina).

El sistema NO gestionará transacciones monetarias directas (pasarela de pagos) en esta fase, pero sí facilitará el contacto directo para la venta (tipo catálogo/vitrina).

---

## 2. Descripción General

### 2.1 Perspectiva del Producto
El sistema debe ser más que un repositorio; debe actuar como una plataforma de **aceleración y visibilidad**. Se integrará conceptualmente con los servicios de apoyo de la universidad (legal, financiero, marketing).

### 2.2 Características de los Usuarios
| Rol | Descripción |
| :--- | :--- |
| **Administrador General** | Gestiona usuarios, configuraciones globales y monitorea el uso del sistema. |
| **Gestor de Marketing** | Crea campañas, eventos, promociones y gestiona la vitrina pública. |
| **Tutor/Mentor** | Brinda asesoría, registra sesiones de mentoría y seguimiento. |
| **Emprendedor** | Estudiante/Alumni que registra su negocio, productos y solicita mentorías. |
| **Visitante** | Usuario no autenticado que explora el catálogo de emprendimientos. |

---

## 3. Requisitos Funcionales

### 3.1 Módulo de Gestión de Emprendimientos
*   **RF-01 Registro de Emprendimiento:** El emprendedor debe poder registrar su negocio con datos básicos (Nombre, Descripción, Categoría, Logo).
*   **RF-02 Catálogo de Productos (FALTANTE EN SQL):** El emprendedor debe poder agregar múltiples productos/servicios a su perfil, incluyendo fotos, descripción, precio referencial.
*   **RF-03 Enlaces de Contacto (FALTANTE EN SQL):** El sistema debe permitir agregar enlaces directos a WhatsApp, Instagram, TikTok y Web propia para cerrar ventas.
*   **RF-04 Clasificación por Rubros:** Los emprendimientos se clasificarán por categorías (Gastronomía, Tecnología, Artesanías, Servicios, etc.).

### 3.2 Módulo de Acompañamiento y Mentoría
*   **RF-05 Solicitud de Mentoría:** Los emprendedores pueden solicitar sesiones con expertos en áreas legales, financieras o de marketing.
*   **RF-06 Registro de Sesiones:** Los tutores deben registrar el avance, temas tratados y tareas asignadas en cada sesión.
*   **RF-07 Guías y Recursos (FALTANTE EN SQL):** Repositorio de información estática sobre "Cómo constituir una empresa", trámites legales, etc.

### 3.3 Módulo de Marketing y Promoción (CRÍTICO)
*   **RF-08 Gestión de Eventos/Campañas:** El área de marketing debe poder crear eventos (ej. "Cyber UIDE", "Feria Navideña") y asociar emprendimientos participantes.
*   **RF-09 Destacados/Vitrina:** Capacidad de marcar ciertos productos o emprendimientos como "Destacados" en la página de inicio.
*   **RF-10 Métricas de Visibilidad:** El emprendedor debe poder ver estadísticas básicas (vistas de su perfil, clics en contacto).

### 3.4 Módulo de Comunidad y Feedback
*   **RF-11 Reseñas y Calificaciones (FALTANTE EN SQL):** Los usuarios autenticados deben poder calificar (estrellas) y dejar reseñas a los emprendimientos para generar confianza.
*   **RF-12 Ranking de Popularidad:** Algoritmo simple para mostrar los emprendimientos más populares o mejor calificados.

---

## 4. Requisitos No Funcionales

### 4.1 Usabilidad y Diseño (UX/UI)
*   **RNF-01 Diseño "Wow":** La interfaz debe ser moderna, visualmente atractiva y responsive (móvil y escritorio), priorizando imágenes de alta calidad.
*   **RNF-02 Facilidad de Uso:** El registro de productos debe ser tan sencillo como publicar en una red social para incentivar el uso.

### 4.2 Rendimiento y Escalabilidad
*   **RNF-03 Carga Rápida:** La vitrina pública debe cargar en menos de 2 segundos.
*   **RNF-04 Escalabilidad:** La base de datos debe soportar el crecimiento de productos y reseñas sin degradar el rendimiento.

### 4.3 Seguridad
*   **RNF-05 Autenticación:** Uso de credenciales seguras y roles definidos para proteger la información administrativa.

---

## 5. Modelo de Datos (Gap Analysis)
Para cumplir con estos requisitos, el modelo de datos actual (`grupo21-6-2026.sql`) debe expandirse para incluir:
1.  Tabla `Productos` (Relacionada a Emprendimiento).
2.  Tabla `Tutores` (Definición faltante).
3.  Tabla `Resenas` (Usuario -> Emprendimiento).
4.  Tabla `Eventos` y `Participacion_Evento`.
5.  Tabla `RedesSociales` o campos JSON en Emprendimiento.

---
**Aprobación:**
Este documento sirve como base para el desarrollo y rectificación del modelo de base de datos y la implementación del prototipo.
