# Sistema de Gestión de Renovaciones de Pólizas

## 1. Resumen de la Solución

El sistema permite a María gestionar pólizas que requieren seguimiento para renovación.

La aplicación reemplaza el seguimiento manual en Excel y centraliza:

- Identificación de pólizas próximas a vencer o vencidas.
- Registro de gestiones realizadas.
- Consulta de historial de gestiones.
- Actualización de renovaciones.

### Objetivo

Maximizar las renovaciones dentro de la ventana crítica de **30 días posteriores al vencimiento**.

---

## 2. Alcance Funcional (MVP)

### Funcionalidades Incluidas

- Visualizar pólizas priorizadas.
- Filtrar pólizas por estado.
- Filtrar pólizas por cliente.
- Registrar gestiones sobre una póliza.
- Consultar historial de gestiones.
- Registrar renovación de una póliza.

### Fuera de Alcance

- CRUD de clientes.
- CRUD de pólizas.
- Autenticación y autorización.
- Roles de usuario.
- Notificaciones.
- Reportes o dashboards.
- Integraciones externas.

---

## 3. Supuestos

- Existe un único usuario operativo (María).
- No existe concurrencia relevante para el MVP.
- Las pólizas y clientes ya existen en el sistema.
- La renovación consiste únicamente en actualizar la fecha de vencimiento.
- No se requiere auditoría histórica de renovaciones.
- No se requieren permisos o roles.
- El volumen de datos es bajo y compatible con SQLite.

---

## 4. Arquitectura

Frontend
React + TypeScript

Backend
Express + TypeScript

Persistencia
SQLite

Comunicación
REST API

---

## 5. Modelo de Datos

### Customer

| Campo | Tipo   |
| ----- | ------ |
| id    | string |
| name  | string |
| phone | string |

> Los clientes son datos precargados. No existe gestión de clientes en el MVP.

---

### Policy

| Campo          | Tipo     |
| -------------- | -------- |
| id             | string   |
| customerId     | string   |
| type           | string   |
| expirationDate | datetime |

---

### Interaction

| Campo     | Tipo     |
| --------- | -------- |
| id        | string   |
| policyId  | string   |
| comment   | string   |
| createdAt | datetime |

---

### Relaciones

```text
Customer 1 ──── N Policy
Policy   1 ──── N Interaction
```

---

## 6. Estados de Póliza (Regla de Negocio Central)

Los estados se calculan dinámicamente a partir de `expirationDate`.

No se almacenan en la base de datos.

### UPCOMING

La póliza aún no ha vencido.

Se considera UPCOMING cuando faltan **30 días o menos** para expirationDate.

Las pólizas con más de 30 días restantes para su vencimiento no forman parte del listado principal
de gestión y no se consideran relevantes para el MVP.

---

### EXPIRED_IN_WINDOW

La póliza venció hace **30 días o menos**.

Representa la máxima prioridad de gestión.

---

### EXPIRED_OUT_WINDOW

La póliza venció hace más de **30 días**.

Se considera fuera de la ventana de renovación.

---

## 7. Reglas de Negocio

### RN-01

El estado de una póliza siempre se calcula a partir de `expirationDate`.

### RN-02

Las pólizas con estado `EXPIRED_IN_WINDOW` deben ser visibles para gestión.

### RN-03

La prioridad de visualización sigue el siguiente orden:

1. EXPIRED_IN_WINDOW
2. UPCOMING
3. EXPIRED_OUT_WINDOW

### RN-04

Toda `Interaction` pertenece a una `Policy` existente.

### RN-05

Registrar una renovación actualiza el valor de `expirationDate`.

---

## 8. Flujo de Datos (Core del Sistema)

### Consultar Pólizas

```text
Frontend
    ↓
GET /policies
    ↓
Backend calcula estado + prioridad
    ↓
Database
    ↓
Response
```

---

### Registrar Gestión

```text
Frontend
    ↓
POST /policies/:id/interactions
    ↓
Backend valida request
    ↓
Guarda Interaction
```

---

### Renovar Póliza

```text
Frontend
    ↓
PATCH /policies/:id/renewal
    ↓
Backend actualiza expirationDate
```

---

## 9. API (Mínima y Suficiente)

### GET /policies

Retorna pólizas con:

- búsqueda por cliente (opcional);
- filtro por estado (opcional);
- orden por prioridad calculado en backend;
- fecha de vencimiento;
- última gestión registrada cuando exista.

---

### GET /policies/:id

Retorna:

- Detalle de la póliza.
- Información del cliente asociado.

---

### GET /policies/:id/interactions

Retorna el historial de gestiones.

---

### POST /policies/:id/interactions

Crea una nueva interacción.

---

### PATCH /policies/:id/renewal

Actualiza la fecha de vencimiento (`expirationDate`).

---

## 10. Validaciones

### Interaction

- `comment` obligatorio.
- La póliza debe existir.

### Renewal

- `expirationDate` obligatorio.
- Debe ser una fecha válida.
- Debe representar una fecha futura.

---

## 11. Decisiones de Diseño

### Backend como Fuente de Verdad

Toda regla de negocio vive en el backend.

El frontend únicamente consume resultados procesados.

---

### Estados Dinámicos

Los estados de póliza no se almacenan.

Se calculan en tiempo de ejecución utilizando `expirationDate`.

---

### API Simple

Se utiliza un único endpoint principal para consultas:

```http
GET /policies
```

con filtros opcionales.

---

### SQLite

SQLite es suficiente para:

- El volumen esperado del MVP.
- La simplicidad operativa.
- La facilidad de despliegue local.

---

## 12. Notas de Diseño Importantes

### Last Interaction

La última interacción se obtiene dinámicamente desde la tabla `Interaction`.

No se almacena como campo persistido.

---

### Prioridad

La prioridad de visualización no es responsabilidad del frontend.

La determina y entrega el backend.

---

## 13. Conclusión

Este diseño está optimizado para:

- Claridad del dominio.
- Baja complejidad.
- Flujo único de negocio.
- Evitar sobrearquitectura.

El sistema no busca escalar prematuramente, sino resolver de forma eficiente y mantenible el
problema de renovación de pólizas.
