# Diseño Técnico — Sistema de Gestión de Renovaciones de Pólizas

## 1. Arquitectura General

El sistema sigue una arquitectura cliente-servidor desacoplada:

- **Frontend:** React + TypeScript
- **Backend:** Node.js + Express + TypeScript
- **Database:** SQLite

La aplicación es un monolito backend con frontend independiente, orientado a un MVP de baja
complejidad.

### Principio Central

> El backend es la única fuente de verdad del dominio.

El frontend únicamente:

- Consume datos.
- Renderiza la interfaz de usuario.
- Ejecuta acciones del usuario.

---

## 2. Estructura del Proyecto

### Frontend

```text
src/
├── pages/
├── features/
├── shared/
├── hooks/
├── services/
├── schemas/
├── types/
```

### pages/

```text
PolicyDashboardPage
```

Único entry point de la aplicación.

---

### features/

Organización por dominio:

```text
features/
├── policies/
```

#### Responsabilidades

- UI por dominio.
- Hooks específicos.
- Composición de componentes.

---

### shared/

#### components/

Componentes reutilizables sin lógica de negocio:

- Button
- Input
- Modal
- Table

#### utils/

Funciones puras:

- formatDate
- helpers

---

### hooks/

Hooks globales reutilizables:

- useDebounce
- useQueryParams

---

### services/

Responsabilidad:

- Comunicación HTTP con backend.
- Sin lógica de negocio.

---

### schemas/

- Validaciones con Zod (frontend).
- Soporte para formularios.

---

### types/

Tipos auxiliares no derivados de schemas.

---

## React Query

Se utiliza para gestionar server-state:

- Policies.
- Policy detail.
- Interactions.

### Ubicación

```text
features/*/hooks/
```

### Responsabilidades

- Fetching.
- Caching.
- Invalidation.
- Loading states.
- Error handling.

---

## Backend

```text
src/
├── routes/
├── controllers/
├── services/
├── repositories/
├── database/
├── schemas/
├── types/
```

---

### routes/

- Definición de endpoints.
- Sin lógica de negocio.

---

### controllers/

#### Responsabilidades

- Manejar requests y responses HTTP.
- Validación con Zod.
- Delegación a services.

---

### services/

#### Core del dominio

Responsabilidades:

- Reglas de negocio.
- Cálculo de estados de póliza.
- Lógica de renovación.
- Orden de prioridad.

---

### repositories/

#### Responsabilidades

- Queries SQL.
- Acceso a SQLite.

#### Regla

> No contienen lógica de negocio.

---

### database/

- Conexión SQLite.
- Inicialización de la base de datos.

---

### schemas/

- Validación de requests.
- Definición estructural del dominio.

---

### types/

Tipos internos del backend.

---

### Flujo Backend

```text
Request
    ↓
Route
    ↓
Controller
    ↓
Service
    ↓
Repository
    ↓
Database
    ↓
Response
```

---

## 3. Reglas de Arquitectura

### Backend como Dominio Único

Toda regla de negocio vive en backend:

- Estados de póliza.
- Prioridades.
- Lógica de renovación.

---

### Repositories

Los repositories:

- Solo ejecutan queries.
- No interpretan reglas.
- No contienen lógica de negocio.

---

### Services

Responsables de:

- Calcular estados (`UPCOMING`, `EXPIRED_IN_WINDOW`, `EXPIRED_OUT_WINDOW`).
- Aplicar prioridad.
- Preparar respuestas del dominio.

---

## 4. Frontend

### Principio

> El frontend es una capa de presentación.

### Responsabilidades

- Renderizado de UI.
- Interacción del usuario.
- Consumo de API.
- Gestión de estado remoto mediante React Query.

---

### Prohibiciones

El frontend no:

- Calcula estados de póliza.
- Define prioridades.
- Implementa reglas de negocio.

---

### React Query

Ubicación:

```text
features/*/hooks/
```

Ejemplos:

- usePoliciesQuery
- usePolicyQuery
- useCreateInteraction

---

### Zod Frontend vs Backend

#### Backend Zod

- Validación real del dominio.
- Fuente de verdad.

#### Frontend Zod

- Validación para UX.
- Prevención de requests inválidos.

---

## 5. Modelo de Datos (SQLite)

### customers

```sql
id TEXT PRIMARY KEY
name TEXT
phone TEXT
```

---

### policies

```sql
id TEXT PRIMARY KEY
customerId TEXT
type TEXT
expirationDate DATETIME
```

---

### interactions

```sql
id TEXT PRIMARY KEY
policyId TEXT
comment TEXT
```

Nota sobre Last Interaction

lastInteraction no existe como columna en la base de datos.

Es un dato derivado que el backend calcula obteniendo la interacción más reciente asociada a una
póliza.

Su objetivo es facilitar la visualización de la última gestión realizada en el listado de pólizas.

---

### Relaciones

```text
Customer 1 ──── N Policy
Policy   1 ──── N Interaction
```

---

## 6. Flujo de Datos

### Consultar Pólizas

```text
Frontend
    ↓
React Query
    ↓
API
    ↓
Service
    ↓
Repository
    ↓
DB
    ↓
Response
```

---

### Crear Interacción

```text
Frontend
    ↓
POST
    ↓
Controller
    ↓
Service
    ↓
Repository
    ↓
DB
```

---

### Renovar Póliza

```text
Frontend
    ↓
PATCH
    ↓
Controller
    ↓
Service
    ↓
Repository
    ↓
DB
```

---

## 7. Estado

### React Query

Responsable de:

- Server-state.
- Cache.
- Sincronización.

---

### Zustand

No se utiliza porque:

- No existe estado global complejo.
- No existe autenticación.
- No hay flujos multi-step.

---

## 8. Validaciones

### Backend (Zod)

- Fuente de verdad del dominio.
- Validación de requests.

---

### Frontend (Zod)

- Validación de formularios.
- UX safety layer.

---

### z.infer

Permite:

- Evitar duplicación de tipos.
- Sincronizar frontend y backend.

---

## 9. Trade-offs

### Feature-Based vs MVC

Se elige Feature-Based porque:

- Menor complejidad.
- Mejor escalabilidad para el MVP.

---

### React Query vs Zustand

React Query se elige porque cubre completamente el problema de server-state.

---

### Zod vs Validación Manual

Zod reduce inconsistencias entre capas y mejora la mantenibilidad.

---

### SQLite

SQLite es suficiente para:

- El volumen esperado del MVP.
- La simplicidad operativa.
- El despliegue local.

---

## 10. Evolución Futura

### Sistema Multiusuario

Requerirá:

- Autenticación.
- Modelo `User`.
- Separación de datos por usuario.

---

### Más UI

Requerirá:

- Routing.
- Nuevas features.
- Mayor modularización.

---

### Integraciones Externas

Requerirá:

- Adapters.
- Manejo de errores externos.
- Servicios de integración.

---

## Conclusión

Este diseño prioriza:

- Claridad del dominio.
- Separación de responsabilidades.
- Simplicidad de implementación.
- Consistencia entre backend y frontend.

El objetivo no es escalar prematuramente, sino resolver de forma eficiente el flujo de renovación de
pólizas manteniendo una arquitectura clara y fácil de evolucionar.
