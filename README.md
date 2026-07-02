# Sistema de Gestión de Renovaciones de Pólizas

## 1. Cómo correrlo

### Requisitos

* Node.js 20.x
* npm 10.x

### Instalar dependencias

```bash
npm install
```

### Ejecutar la aplicación

```bash
npm run dev
```

### Acceso

Frontend:

```text
http://localhost:5000
```

Backend:

```text
http://localhost:3000
```

### Ejecutar tests

```bash
npm test
```

## 2. Decisiones de diseño y por qué

### Arquitectura monolítica

Se utilizó un monolito compuesto por un backend en Express y un frontend en React dentro del mismo repositorio.

Esta decisión reduce la complejidad operativa para una prueba técnica y permite enfocarse en la solución del problema de negocio en lugar de en la infraestructura.

---

### Separación entre Frontend y Backend

Aunque ambos viven en el mismo repositorio, cada capa tiene responsabilidades claramente definidas:

* Backend: reglas de negocio, validaciones de dominio y persistencia.
* Frontend: presentación, interacción del usuario y consumo de APIs.

Esto evita duplicar lógica y mantiene una única fuente de verdad.

---

### Backend como fuente de verdad

Toda la lógica de negocio se centralizó en el backend.

El frontend no calcula estados de pólizas ni aplica reglas de renovación; únicamente consume y muestra la información entregada por la API.

---

### React Query para Server State

Se utilizó React Query para gestionar:

* Fetching.
* Cache.
* Invalidación de datos.
* Estados de carga.
* Sincronización después de mutaciones.

Esto simplifica el manejo del estado remoto y evita soluciones de estado global innecesarias.

---

### Estado local para UI

El estado de interfaz se maneja mediante estado local de React.

No se incorporaron librerías adicionales de manejo de estado global debido al tamaño y alcance del MVP.

---

### Persistencia con SQLite

SQLite fue elegido por su simplicidad y porque no requiere instalación ni configuración adicional para ejecutar la solución localmente.

Esto facilita la evaluación del proyecto y reduce dependencias externas.

---

### Enfoque MVP

Se priorizó implementar únicamente las funcionalidades necesarias para resolver el flujo principal de gestión de renovaciones.

Se evitó incorporar complejidad prematura o funcionalidades no requeridas por el enunciado.

## 3. Qué dejé fuera y por qué

### Autenticación y autorización

No se implementó autenticación de usuarios ni control de permisos.

Para el alcance del MVP se asumió un único usuario operativo y se priorizó el flujo principal de gestión de renovaciones.

---

### Paginación

El listado de pólizas se carga completo.

Dado el volumen esperado para esta prueba técnica, la complejidad adicional de implementar paginación no aportaba valor significativo.

---

### Auditoría avanzada

No se implementó trazabilidad detallada de cambios, historial de modificaciones ni registro de acciones por usuario.

Se priorizó únicamente el historial de interacciones requerido para la gestión de pólizas.

### Optimización para grandes volúmenes

No se realizaron optimizaciones específicas para escenarios de alta concurrencia o grandes cantidades de datos.

El objetivo fue construir una solución simple, mantenible y suficiente para el alcance planteado.

---

### Cobertura completa de pruebas

Se implementaron pruebas sobre los comportamientos más críticos del flujo principal.

No se buscó cobertura total del sistema para mantener el enfoque en las funcionalidades centrales de la prueba.

# Si esto fuera a producción mañana, ¿qué le falta?

Aunque la solución implementa los requerimientos solicitados para la prueba, antes de ser desplegada en un entorno productivo incorporaría:

### Seguridad

* Autenticación y autorización de usuarios.
* Protección frente a abuso de APIs mediante rate limiting.
* Sanitización y validación defensiva de entradas de usuario.
* Mitigación de ataques XSS mediante escape y validación de contenido mostrado en la interfaz.
* Auditoría y trazabilidad de acciones críticas realizadas sobre pólizas e interacciones.

### Observabilidad

- Monitoreo centralizado de errores (por ejemplo, mediante Sentry).
- Métricas de uso y rendimiento para frontend.

### Persistencia

Actualmente SQLite es suficiente para el alcance de la prueba.

Para producción evaluaría:
- Estrategia de backups y recuperación ante desastres.
- Migraciones automatizadas de base de datos.

### Experiencia de Usuario

* Confirmaciones para acciones críticas.
* Paginación de resultados.
* Estados vacíos y mensajes de error más detallados.

### Calidad

* Mayor cobertura de pruebas.
* Pruebas end-to-end.
* Pipeline de integración y despliegue continuo.
* Análisis automático de calidad y seguridad del código.

## Tiempo aproximado

La prueba tomó aproximadamente entre 10 y 12 horas distribuidas en varios días.

El tiempo se invirtió principalmente en:

* Diseño y modelado del dominio.
* Definición de la arquitectura backend.
* Implementación de la API y persistencia.
* Construcción de la interfaz React.
* Integración frontend-backend.
* Configuración de Webpack, TypeScript, ESLint y Jest.
* Implementación de pruebas automatizadas.
* Ajustes de UI y experiencia de usuario.

## ¿Qué mejoraría de esta prueba técnica?

Incluiría algunos requisitos no funcionales mínimos (por ejemplo, volumen esperado de datos o cantidad de usuarios concurrentes).

Esto permitiría tomar decisiones arquitectónicas más fundamentadas sobre aspectos como persistencia, escalabilidad, manejo de estados y optimización de consultas.

Durante la implementación asumí que se trataba de un MVP para un único usuario operativo, por lo que varias decisiones se orientaron a la simplicidad y mantenibilidad por encima de la escalabilidad.

---

# Capturas

### Imagen 1

![img1](docs/images/img1.png)

### Imagen 2

![img2](docs/images/img2.png)

### Imagen 3

![img3](docs/images/img3.png)

### Imagen 4

![img4](docs/images/img4.png)

### Imagen 5

![img5](docs/images/img5.png)

### Imagen 6

![img6](docs/images/img6.png)

### Imagen 7

![img7](docs/images/img7.png)

### Imagen 8

![img8](docs/images/img8.png)
