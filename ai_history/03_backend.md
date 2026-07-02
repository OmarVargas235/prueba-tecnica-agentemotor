# 03_backend.md

# Backend Specification

## 1. Objetivo del backend

El backend es responsable de centralizar las reglas de negocio relacionadas con la gestión de
renovaciones de pólizas.

Debe proporcionar la información necesaria para:

- visualizar pólizas priorizadas;
- consultar el detalle de una póliza;
- consultar historial de gestiones;
- registrar nuevas gestiones;
- registrar renovaciones.

El backend es la única fuente de verdad del dominio.

---

# 2. Modelo de datos

## Customer

| Campo | Tipo |
| ----- | ---- |
| id    | TEXT |
| name  | TEXT |
| phone | TEXT |

---

## Policy

| Campo          | Tipo     |
| -------------- | -------- |
| id             | TEXT     |
| customerId     | TEXT     |
| type           | TEXT     |
| expirationDate | DATETIME |

---

## Interaction

| Campo    | Tipo |
| -------- | ---- |
| id       | TEXT |
| policyId | TEXT |
| comment  | TEXT |

---

## Relaciones

Customer 1 → N Policy

Policy 1 → N Interaction

---

# 3. Estados de póliza

Los estados de póliza son calculados dinámicamente.

No deben persistirse en la base de datos.

---

## UPCOMING

La póliza aún no ha vencido.

Faltan 30 días o menos para su vencimiento.

---

## EXPIRED_IN_WINDOW

La póliza venció hace 30 días o menos.

---

## EXPIRED_OUT_WINDOW

La póliza venció hace más de 30 días.

---

# 4. Reglas de cálculo de estado

Para una fecha actual determinada:

### UPCOMING

expirationDate > currentDate

y

daysUntilExpiration <= 30

---

### EXPIRED_IN_WINDOW

expirationDate <= currentDate

y

daysSinceExpiration <= 30

---

### EXPIRED_OUT_WINDOW

daysSinceExpiration > 30

---

# 5. Contratos de API

## GET /policies

Obtiene las pólizas disponibles para gestión.

### Query Params

| Parámetro | Tipo   | Obligatorio |
| --------- | ------ | ----------- |
| customer  | string | No          |
| status    | string | No          |

### Valores válidos para status

- UPCOMING
- EXPIRED_IN_WINDOW
- EXPIRED_OUT_WINDOW

### Response

```json
[
    {
        "id": "string",
        "type": "string",
        "expirationDate": "datetime",
        "status": "UPCOMING",
        "customer": {
            "id": "string",
            "name": "string",
            "phone": "string"
        },
        "lastInteraction": {
            "comment": "string",
            "createdAt": "datetime"
        }
    }
]
```

`lastInteraction` puede ser null cuando la póliza no tiene gestiones registradas.

---

## GET /policies/:id

Obtiene el detalle de una póliza.

### Response

```json
{
    "id": "string",
    "type": "string",
    "expirationDate": "datetime",
    "status": "UPCOMING",
    "customer": {
        "id": "string",
        "name": "string",
        "phone": "string"
    },
    "interactions": [
        {
            "id": "string",
            "comment": "string",
            "createdAt": "datetime"
        }
    ]
}
```

---

## POST /policies/:id/interactions

Registra una nueva gestión.

### Request

```json
{
    "comment": "string"
}
```

### Response

```json
{
    "id": "string",
    "policyId": "string",
    "comment": "string"
}
```

---

## PATCH /policies/:id/renewal

Registra una renovación.

### Request

```json
{
    "expirationDate": "datetime"
}
```

### Response

```json
{
    "id": "string",
    "expirationDate": "datetime"
}
```

---

## GET /policies/:id/interactions

Obtiene el historial de gestiones de una póliza.

### Response

```json
[
    {
        "id": "string",
        "comment": "string",
        "createdAt": "datetime"
    }
]
```

---

# 6. Reglas de negocio

## RB-01

El estado de una póliza siempre debe calcularse a partir de expirationDate.

---

## RB-02

Los estados de póliza nunca deben persistirse.

---

## RB-03

Toda Interaction debe pertenecer a una Policy existente.

---

## RB-04

Una renovación actualiza expirationDate de la póliza.

---

## RB-05

El backend debe soportar búsqueda por cliente.

---

## RB-06

El backend debe soportar filtrado por estado.

---

## RB-07

Las pólizas deben retornarse ordenadas por prioridad de negocio:

1. EXPIRED_IN_WINDOW
2. UPCOMING
3. EXPIRED_OUT_WINDOW

# 7. Datos iniciales requeridos

La aplicación debe iniciar con datos precargados.

El evaluador no debe crear información manualmente para probar el sistema.

Los datos iniciales deben incluir:

## Customers

Al menos dos clientes.

---

## Policies

Al menos una póliza en cada estado de negocio:

- UPCOMING
- EXPIRED_IN_WINDOW
- EXPIRED_OUT_WINDOW

---

## Interactions

Al menos una interacción registrada para demostrar el historial de seguimiento.

---

# 8. Cobertura mínima esperada

Las pruebas deben verificar al menos:

## Estados de póliza

- cálculo de UPCOMING
- cálculo de EXPIRED_IN_WINDOW
- cálculo de EXPIRED_OUT_WINDOW

---

## Endpoints

- GET /policies
- GET /policies/:id
- GET /policies/:id/interactions
- POST /policies/:id/interactions
- PATCH /policies/:id/renewal

---

## Reglas críticas

- una interacción requiere una póliza existente;
- una renovación actualiza expirationDate;
- los estados son calculados y no persistidos.
