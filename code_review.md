# Revisión de Código – expired_policies.py

## Problema 1: Aplicación ejecutándose en modo debug

### Ubicación

```python
if __name__ == '__main__':
    app.run(debug=True)
```

### Qué está mal

La aplicación se encuentra configurada para ejecutarse con `debug=True`.

### Por qué importa

El modo debug está pensado únicamente para desarrollo local.

Si ocurre un error en producción, Flask puede exponer información interna de la aplicación, como trazas completas de ejecución, rutas internas y detalles de implementación.

Además, una configuración incorrecta de debug puede representar riesgos de seguridad.

### Impacto en el negocio

María podría encontrarse con errores inesperados y la aplicación podría exponer información sensible que no debería ser visible para usuarios finales.

Esto aumenta el riesgo de incidentes de seguridad y afecta la confianza en el sistema.

### Cómo lo arreglaría

Separar claramente los entornos de desarrollo y producción.

La aplicación debería ejecutarse con debug deshabilitado en producción y utilizar configuración basada en variables de entorno.

---

## Problema 2: Falta de manejo de errores y validación de datos

### Ubicación

```python
client = cursor.fetchone()

result.append({
    'client_name': client[0],
    'client_phone': client[1],
})
```

### Qué está mal

El código asume que siempre existe un cliente asociado a la póliza.

Sin embargo, `fetchone()` puede retornar `None`.

En ese caso, acceder a:

```python
client[0]
```

generará una excepción.

### Por qué importa

Una única inconsistencia en los datos puede provocar que falle toda la petición.

El endpoint no maneja errores ni valida que los datos recuperados realmente existan antes de utilizarlos.

### Impacto en el negocio

María podría intentar consultar pólizas vencidas y recibir un error 500, impidiendo visualizar información válida que sí existe en el sistema.

Un único registro inconsistente podría afectar la operación completa del asesor.

### Cómo lo arreglaría

Validar explícitamente que el cliente exista antes de acceder a sus propiedades.

Por ejemplo:

```python
if client is None:
    continue
```

o retornar un error controlado dependiendo de la regla de negocio definida.

También implementaría manejo global de errores para evitar respuestas inesperadas al usuario.

---

## Problema 3: Regla de negocio hardcodeada dentro del endpoint

### Ubicación

```python
priority = 'urgent' if days_overdue > 7 else 'normal'
```

### Qué está mal

La prioridad de una póliza se calcula mediante una regla fija embebida directamente en el endpoint.

No existe contexto que justifique por qué siete días representa el límite entre una prioridad normal y urgente.

### Por qué importa

Las reglas de negocio suelen cambiar con el tiempo.

Cuando una regla está distribuida dentro del código de los endpoints, resulta más difícil mantenerla, probarla y modificarla.

Además, diferentes partes del sistema podrían terminar utilizando criterios distintos para calcular prioridades.

### Impacto en el negocio

María podría estar gestionando pólizas utilizando una priorización incorrecta.

Si la regla real del negocio cambia, los asesores podrían enfocarse en clientes equivocados y reducir la efectividad de las renovaciones.

### Cómo lo arreglaría

Extraería la lógica de priorización a una capa de negocio dedicada.

Por ejemplo:

```python
priority = calculate_policy_priority(policy)
```

De esta forma la regla queda centralizada, es más fácil de modificar y puede reutilizarse en otros procesos del sistema.
