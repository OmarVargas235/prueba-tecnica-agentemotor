# 04_frontend.md

# Frontend Specification

## Objetivo

El frontend proporciona una única interfaz para que María gestione renovaciones de pólizas.

Su responsabilidad es exclusivamente de presentación e interacción.

El frontend:

- Consume datos del backend.
- Permite ejecutar acciones del usuario.
- Refleja el estado actual del sistema.

No contiene lógica de negocio.

---

# 1. Principios del Frontend

Estas reglas aplican a toda la aplicación.

---

## PF-01 — Backend como Fuente de Verdad

Toda la información del dominio proviene del backend.

El frontend únicamente consume y presenta información.

---

## PF-02 — Sin Lógica de Negocio

El frontend no:

- Calcula estados de póliza.
- Determina prioridades.
- Aplica reglas de renovación.
- Transforma el modelo de dominio.
- Interpreta reglas del negocio.

Toda regla vive en el backend.

---

## PF-03 — Server State vs UI State

### Server State

Gestionado mediante React Query.

Ejemplos:

- Policies.
- Policy detail.
- Interactions.

---

### UI State

Gestionado mediante estado local de componentes.

Ejemplos:

- Inputs.
- Modales.
- Selección de póliza.

---

### Restricción

No existe estado global adicional.

---

## PF-04 — Validación

Zod se utiliza únicamente como capa de UX.

Responsabilidades:

- Validación de formularios.
- Prevención de requests inválidos.

No define reglas de dominio.

---

# 2. Estructura General de la Aplicación

La aplicación contiene una única página.

```text
PolicyDashboardPage
```

No existe routing adicional.

---

# 3. Estructura Funcional de la Pantalla

La interfaz se divide en cuatro áreas funcionales.

---

## 3.1 Filtros

Permite:

- Búsqueda por cliente.
- Filtrado por estado.

---

## 3.2 Listado de Pólizas

Muestra las pólizas obtenidas desde el backend.

Permite:

- Visualizar resultados.
- Seleccionar una póliza.

---

## 3.3 Detalle de Póliza

Muestra información de la póliza seleccionada.

Incluye:

- Datos del cliente.
- Tipo de póliza.
- Fecha de vencimiento.
- Estado de la póliza.
- Historial de interacciones.

El estado siempre proviene del backend.

---

## 3.4 Acciones

Permite ejecutar acciones sobre la póliza seleccionada.

Incluye:

- Registro de interacción.
- Registro de renovación.

---

# 4. Estructura por Features

## features/policies

Responsable de:

- Listado de pólizas.
- Filtros.
- Detalle de póliza.
- Renovaciones.

---

# 5. Componentes Principales

```text
PolicyDashboardPage
PolicyFilters
PolicyList
PolicyListItem
PolicyDetail
InteractionHistory
InteractionForm
RenewalForm
```

---

## Responsabilidad General

Los componentes:

- Renderizan UI.
- Disparan acciones.
- Consumen hooks.

No contienen lógica de negocio.

---

# 6. Gestión de Datos

## React Query

React Query gestiona todo el server state.

---

### Queries

```text
GET /policies
GET /policies/:id
GET /policies/:id/interactions
```

---

### Mutations

```text
POST /policies/:id/interactions
PATCH /policies/:id/renewal
```

---

### Responsabilidades

- Fetching.
- Caching.
- Sincronización.
- Invalidación.
- Loading states.
- Error handling.

---

# 7. Contratos de Backend

El frontend consume directamente los contratos definidos por el backend.

---

## Regla

El frontend:

- Consume los contratos expuestos por el backend.
- No transforma estructuras del dominio.
- No recalcula información recibida.

---

# 8. Estados de Interfaz

## Loading

Se muestra mientras existe una petición en curso.

Aplica a:

- Listado.
- Detalle.
- Historial.
- Mutaciones.

---

## Empty

Se muestra cuando no existen datos disponibles.

Ejemplos:

- Sin pólizas.
- Sin interacciones.

---

## Error

Se muestra cuando una operación falla.

Ejemplos:

- Error de carga.
- Error de guardado.
- Error de renovación.

---

# 9. Formularios y Validación

## InteractionForm

### Validaciones UX

- `comment` requerido.
- `comment` no vacío.

---

## RenewalForm

### Validaciones UX

- `expirationDate` requerido.
- Fecha válida.
- Fecha futura.

---

## Restricción

La validación definitiva siempre ocurre en backend.

---

# 10. Flujos Principales

## Visualización de Pólizas

### Flujo

```text
Carga de PolicyDashboardPage
            ↓
GET /policies
            ↓
Render de listado
            ↓
Usuario filtra o busca
            ↓
Usuario selecciona póliza
            ↓
GET /policies/:id
            ↓
GET /policies/:id/interactions
            ↓
Render de detalle e historial
```

---

## Registro de Interacción

### Flujo

```text
Usuario completa formulario
            ↓
POST /interactions
            ↓
Mutation exitosa
            ↓
Invalidación de queries
            ↓
Actualización automática de UI
```

---

## Renovación de Póliza

### Flujo

```text
Usuario ingresa fecha
            ↓
PUT /policies/:id
            ↓
Mutation exitosa
            ↓
Refetch de datos
            ↓
UI actualizada
```

---

# 11. Cobertura Mínima de Tests

## Listado

Validar:

- Render de datos.
- Loading state.
- Empty state.
- Error state.

---

## Detalle

Validar:

- Render correcto de información.

---

## Formularios

Validar:

- Reglas de validación UX.
- Ejecución de submit.

---

## React Query

Validar:

- Invalidación de queries.
- Sincronización después de mutaciones.

---

# 12. Restricciones Finales

## RF-01

Existe una única página:

```text
PolicyDashboardPage
```

---

## RF-02

No existe routing adicional.

---

## RF-03

No existe estado global adicional.

---

## RF-04

No existe lógica de dominio en frontend.

---

## RF-05

React Query es la única solución para server state.

---

## RF-06

El frontend no calcula ni transforma estados de negocio.

---

# Resultado Esperado

Este frontend está diseñado para:

- Consumir datos sin interpretarlos.
- Ejecutar acciones sin lógica de negocio.
- Mantener dependencia total del backend.
- Ser simple y predecible.
- Ser fácil de implementar y mantener.
- Reflejar fielmente el estado del dominio definido por el backend.

El frontend funciona exclusivamente como una capa de presentación sobre la lógica de negocio
centralizada en el backend.
