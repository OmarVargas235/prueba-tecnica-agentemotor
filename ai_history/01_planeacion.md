# Entendimiento del problema y definición del MVP

## 1. Objetivo de negocio

Maximizar la cantidad de pólizas renovadas antes de que expire la ventana crítica de renovación de
30 días.

El objetivo del sistema no es administrar clientes ni reemplazar Excel por una aplicación más
moderna. El objetivo es ayudar al asesor a identificar y gestionar oportunamente pólizas que
requieren atención para reducir la pérdida de renovaciones.

---

## 2. Problema que resuelve el sistema

Actualmente María administra su cartera mediante un archivo Excel.

Cada semana revisa manualmente las pólizas próximas a vencer, contacta a los clientes y registra el
seguimiento realizado.

Este proceso presenta varios problemas:

- Las pólizas pueden pasar desapercibidas.
- El seguimiento depende de procesos manuales.
- Se pierde contexto sobre gestiones anteriores.
- Algunas pólizas vencen sin recibir atención.
- Cuando transcurre la ventana crítica de renovación, María pierde ventaja competitiva frente a
  otros intermediarios.

El sistema busca evitar que pólizas renovables permanezcan invisibles para el asesor durante el
período en el que todavía existe una oportunidad real de renovación.

---

## 3. Reglas de negocio principales

### Regla 1: Ventana crítica de renovación

Una póliza vencida puede renovarse bajo las condiciones actuales únicamente durante los 30 días
posteriores a su vencimiento.

### Regla 2: No todas las pólizas vencidas tienen la misma prioridad

Una póliza vencida hace 5 días representa una oportunidad activa de renovación.

Una póliza vencida hace 35 días ya perdió la ventaja comercial asociada a la renovación.

### Regla 3: Priorización de atención

Las pólizas deben visualizarse según su prioridad de gestión:

**Prioridad 1**

- Pólizas vencidas dentro de la ventana de 30 días.

**Prioridad 2**

- Pólizas próximas a vencer.

**Prioridad 3**

- Pólizas vencidas fuera de la ventana.

### Regla 4: Definición de "próxima a vencer"

El enunciado no especifica cuántos días antes del vencimiento una póliza debe considerarse próxima a
vencer.

Para efectos del MVP se asumirá que una póliza es "próxima a vencer" cuando faltan 30 días o menos
para su vencimiento.

Este valor se define como supuesto debido a que el enunciado no especifica un umbral concreto y
podrá ajustarse en versiones futuras.

---

## 4. Flujo principal de trabajo de María

1. María abre la aplicación.
2. Consulta las pólizas que requieren atención.
3. Identifica cuáles están:

    - próximas a vencer;
    - vencidas dentro de la ventana de renovación.

4. Contacta al cliente correspondiente.
5. Registra el resultado de la gestión realizada.
6. Consulta el historial de gestiones cuando necesita recuperar contexto.
7. Si la póliza se renueva, actualiza la fecha de vencimiento.
8. Continúa trabajando sobre las siguientes pólizas priorizadas.

---

## 5. Funcionalidades incluidas en el MVP

Las funcionalidades incluidas fueron seleccionadas por su contribución directa al objetivo de
negocio.

Cualquier capacidad que no ayudara a identificar, dar seguimiento o renovar pólizas fue excluida del
MVP.

### 5.1 Visualización de pólizas priorizadas para gestión

El sistema debe mostrar las pólizas relevantes para la gestión diaria del asesor.

Debe permitir identificar:

- pólizas próximas a vencer;
- pólizas vencidas dentro de la ventana de renovación;
- pólizas vencidas fuera de la ventana.

Además debe incluir:

- orden por prioridad de negocio;
- búsqueda por cliente;
- filtro por estado;
- visualización de fecha de vencimiento;
- visualización de la última gestión registrada.

### 5.2 Registro de gestiones realizadas

El sistema debe permitir registrar observaciones asociadas a una póliza.

Ejemplos:

- llamada realizada;
- cliente no respondió;
- cliente solicitó información adicional;
- seguimiento pendiente.

Cada gestión debe quedar asociada a la póliza correspondiente.

### 5.3 Consulta de historial de gestiones

El sistema debe permitir visualizar las gestiones previamente registradas para una póliza.

Esto evita la pérdida de contexto mencionada por María y permite continuar conversaciones anteriores
con conocimiento del estado actual.

### 5.4 Renovación de póliza

El sistema debe permitir registrar la renovación de una póliza actualizando su fecha de vencimiento.

Una vez renovada, la póliza deja de formar parte de los casos prioritarios asociados al vencimiento
anterior y comienza un nuevo ciclo de seguimiento.

---

## 6. Funcionalidades explícitamente excluidas del MVP

### Gestión de clientes

- crear clientes;
- editar clientes;
- eliminar clientes.

**Motivo:** el problema descrito no está relacionado con la administración de clientes. Se asume una
cartera existente.

### Gestión de pólizas

- crear pólizas;
- editar pólizas;
- eliminar pólizas.

**Motivo:** se asume una cartera precargada de pólizas existentes.

### Autenticación y autorización

- login;
- roles;
- permisos.

**Motivo:** el enunciado no presenta escenarios multiusuario ni restricciones de acceso.

### Notificaciones automáticas

- correos;
- SMS;
- WhatsApp;
- recordatorios programados.

**Motivo:** pueden aportar valor futuro, pero no son necesarias para validar la solución al problema
principal.

### Reportes y analítica

- dashboards;
- métricas;
- gráficos.

**Motivo:** no contribuyen directamente a la gestión operativa de renovaciones.

### Integraciones externas

- aseguradoras;
- CRM;
- sistemas de mensajería.

**Motivo:** fuera del alcance del problema planteado.

---

## 7. Riesgos y supuestos del MVP

### Supuesto 1

La cartera inicial de clientes y pólizas ya existe y estará disponible en el sistema.

### Supuesto 2

María es la única usuaria relevante para el escenario evaluado.

### Supuesto 3

La fecha de vencimiento de cada póliza es información confiable y ya se encuentra registrada.

### Supuesto 4

El sistema trabajará inicialmente con un conjunto de datos precargado para facilitar la evaluación
del MVP.

### Riesgo 1

Si la información inicial de pólizas es incorrecta o está desactualizada, la priorización perderá
efectividad.

### Riesgo 2

El MVP depende de que María registre las gestiones realizadas para conservar el contexto de
seguimiento.

### Riesgo 3

El sistema mejora la visibilidad de oportunidades, pero no garantiza que una póliza sea renovada.

---

## 8. Justificación de las funcionalidades incluidas

### Visualización de pólizas priorizadas para gestión

Permite responder la pregunta principal del producto:

> ¿A quién debo llamar hoy?

Aporta valor directo porque permite identificar qué pólizas necesitan atención antes de perder la
oportunidad de renovación.

### Registro de gestiones realizadas

Reemplaza el seguimiento manual realizado en Excel y evita la pérdida de información sobre contactos
previos.

### Consulta de historial de gestiones

Conserva el contexto comercial de cada póliza y permite continuar gestiones sin depender de memoria
o notas dispersas.

### Renovación de póliza

Permite cerrar exitosamente el proceso de renovación y mantener actualizada la nueva fecha de
vencimiento sobre la cual girará el siguiente ciclo de seguimiento.
