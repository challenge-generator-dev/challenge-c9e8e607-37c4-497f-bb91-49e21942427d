# Implementación de operaciones CRUD de ordenes en DynamoDB

El sistema debe permitir la gestión de órdenes a través de operaciones CRUD (Crear, Leer, Actualizar, Eliminar) en DynamoDB. Las órdenes se crearán, leerán, actualizarán y eliminarán desde la interfaz de usuario, y la infraestructura debe ser versionada utilizando Terraform.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Persistir ordenes en DynamoDB desde la interfaz |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 10 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm · Terraform 1.5+.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial del entorno

**Objetivo:** Configurar el entorno de desarrollo para permitir la gestión de órdenes en DynamoDB.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Implementa OrdersRuntime en api para validar la configuración y consultar la disponibilidad del almacenamiento mediante el puerto StorageHealth.
- Conserva React, DynamoDB local y Terraform como configuración de apoyo, sin convertir sus archivos de infraestructura en piezas de práctica.
- No agregues piezas a infra ni infra-local: ambos componentes tienen rol support.
- Verifica la presencia de la definición Terraform de la tabla mediante la restricción estática c1.

**Entregable:** Entorno reproducible con una comprobación de readiness en el componente api y una definición de infraestructura Terraform verificable estáticamente.

<details>
<summary>Pistas de conocimiento</summary>

- Utilizar Terraform para versionar la infraestructura.
- Configurar DynamoDB para almacenar las órdenes.

</details>

### Fase 2: Implementación de la creación de órdenes

**Objetivo:** Implementar la funcionalidad para crear nuevas órdenes en DynamoDB.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Crear una nueva orden en DynamoDB desde la interfaz de usuario.
- Validar que la orden se almacena correctamente en DynamoDB.

**Entregable:** Funcionalidad para crear nuevas órdenes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utilizar la API de DynamoDB para crear nuevas órdenes.
- Validar los datos de la orden antes de almacenarlos.

</details>

### Fase 3: Implementación de la lectura de órdenes

**Objetivo:** Implementar la funcionalidad para leer órdenes existentes en DynamoDB.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Leer una orden existente en DynamoDB desde la interfaz de usuario.
- Mostrar los detalles de la orden en la interfaz de usuario.

**Entregable:** Funcionalidad para leer órdenes existentes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utilizar la API de DynamoDB para leer órdenes existentes.
- Mostrar los detalles de la orden en la interfaz de usuario.

</details>

### Fase 4: Implementación de la actualización de órdenes

**Objetivo:** Implementar la funcionalidad para actualizar órdenes existentes en DynamoDB.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Actualizar una orden existente en DynamoDB desde la interfaz de usuario.
- Validar que la orden se actualiza correctamente en DynamoDB.

**Entregable:** Funcionalidad para actualizar órdenes existentes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utilizar la API de DynamoDB para actualizar órdenes existentes.
- Validar los datos de la orden antes de actualizarlos.

</details>

### Fase 5: Implementación de la eliminación de órdenes

**Objetivo:** Implementar la funcionalidad para eliminar órdenes existentes en DynamoDB.

**Tiempo estimado:** 1 hora

**Instrucciones:**

- Eliminar una orden existente en DynamoDB desde la interfaz de usuario.
- Validar que la orden se elimina correctamente en DynamoDB.

**Entregable:** Funcionalidad para eliminar órdenes existentes en DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utilizar la API de DynamoDB para eliminar órdenes existentes.
- Validar que la orden se elimina correctamente.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y cómo se aplican en este reto?
- **paraQueSirve**: ¿Para qué sirve la gestión de órdenes en DynamoDB desde la interfaz?
- **comoSeUsa**: ¿Cómo se utiliza la API de DynamoDB para realizar operaciones CRUD?
- **erroresComunes**: ¿Cuáles son los errores comunes al realizar operaciones CRUD en DynamoDB y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de operaciones CRUD en DynamoDB desde la interfaz?

## Criterios de Evaluacion

- Configuración inicial del entorno con React, DynamoDB y Terraform.
- Implementación de la creación de órdenes en DynamoDB.
- Implementación de la lectura de órdenes en DynamoDB.
- Implementación de la actualización de órdenes en DynamoDB.
- Implementación de la eliminación de órdenes en DynamoDB.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial del entorno | Validación de configuración y readiness de dependencias | `api/src/application/runtime/orders-runtime.ts:OrdersRuntime` | Con configuración completa y almacenamiento accesible, la comprobación informa readiness sin exponer secretos.; La configuración incompleta y los fallos de acceso o conectividad producen errores distinguibles.; La infraestructura de apoyo conserva una definición Terraform de la tabla detectable mediante c1. | `api/src/acceptance/f1.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de la creación de órdenes | Orquestación de estado de formularios React contra un puerto | `client/src/features/orders/hooks/use-create-order.ts:useCreateOrder` | Una orden válida enviada desde React se persiste una sola vez mediante una escritura condicionada.; Una entrada inválida o un identificador duplicado no modifica la tabla y deja un error recuperable en la interfaz.; Un fallo del puerto de API restablece el estado de envío sin perder los datos introducidos. | — | — |
| f2 — Implementación de la creación de órdenes | Persistencia condicional y mapeo de errores de DynamoDB | `api/src/infrastructure/dynamodb/dynamodb-order-creator.ts:DynamoDbOrderCreator` | Una orden válida enviada desde React se persiste una sola vez mediante una escritura condicionada.; Una entrada inválida o un identificador duplicado no modifica la tabla y deja un error recuperable en la interfaz.; Un fallo del puerto de API restablece el estado de envío sin perder los datos introducidos. | `api/src/acceptance/f2.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Implementación de la lectura de órdenes | Carga de colecciones y estados asíncronos en React | `client/src/features/orders/hooks/use-orders.ts:useOrders` | La interfaz muestra las órdenes devueltas por la API y permite reintentar una lectura fallida.; El adaptador recorre todas las páginas de resultados y devuelve una colección vacía cuando no existen órdenes.; Un fallo de DynamoDB no produce una lista parcial presentada como resultado exitoso. | — | — |
| f3 — Implementación de la lectura de órdenes | Lectura paginada y mapeo de registros DynamoDB | `api/src/infrastructure/dynamodb/dynamodb-order-reader.ts:DynamoDbOrderReader` | La interfaz muestra las órdenes devueltas por la API y permite reintentar una lectura fallida.; El adaptador recorre todas las páginas de resultados y devuelve una colección vacía cuando no existen órdenes.; Un fallo de DynamoDB no produce una lista parcial presentada como resultado exitoso. | `api/src/acceptance/f3.test.ts` | `cd api && npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f4 — Implementación de la actualización de órdenes | Sincronización de actualizaciones remotas con estado React | `client/src/features/orders/hooks/use-update-order.ts:useUpdateOrder` | Una actualización válida desde React reemplaza la orden mostrada después de confirmarse en la API.; La escritura exige que la orden exista y devuelve sus atributos actualizados.; Un fallo de API conserva el estado previo y una orden inexistente no se convierte en una creación implícita. | — | — |
| f4 — Implementación de la actualización de órdenes | Actualización condicionada sin upsert y mapeo de resultados | — | Una actualización válida desde React reemplaza la orden mostrada después de confirmarse en la API.; La escritura exige que la orden exista y devuelve sus atributos actualizados.; Un fallo de API conserva el estado previo y una orden inexistente no se convierte en una creación implícita. | — | — |
| f5 — Implementación de la eliminación de órdenes | Eliminación con confirmación remota y recuperación de estado | `client/src/features/orders/hooks/use-delete-order.ts:useDeleteOrder` | Una eliminación confirmada por la API retira la orden de la colección mostrada.; La escritura exige que la orden exista y distingue un resultado exitoso de una orden inexistente.; Un fallo de API o de DynamoDB restaura la orden en la interfaz y no presenta la eliminación como exitosa. | — | — |
| f5 — Implementación de la eliminación de órdenes | Eliminación condicional y confirmación de resultados DynamoDB | — | Una eliminación confirmada por la API retira la orden de la colección mostrada.; La escritura exige que la orden exista y distingue un resultado exitoso de una orden inexistente.; Un fallo de API o de DynamoDB restaura la orden en la interfaz y no presenta la eliminación como exitosa. | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `api` | `api/` | practice | server | Node | DynamoDB |
| `client` | `client/` | chapter, support | client | React | React |
| `infra` | `infra/` | support | infra | Terraform (AWS) | Terraform |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate` — componente `infra` (support).
3. `cd api && npm install --no-audit --no-fund && npm run build` — componente `api` (practice).
4. `cd client && npm install --no-audit --no-fund && npm run build` — componente `client` (chapter, support).

### Contratos entre componentes

- `api` expone http (api: http://localhost:3000):
  - `GET /health`
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/{orderId}`
  - `PUT /orders/{orderId}`
  - `DELETE /orders/{orderId}`
- `client` expone http (api: http://localhost:3000):
  - `GET /health`
  - `POST /orders`
  - `GET /orders`
  - `GET /orders/{orderId}`
  - `PUT /orders/{orderId}`
  - `DELETE /orders/{orderId}`

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
