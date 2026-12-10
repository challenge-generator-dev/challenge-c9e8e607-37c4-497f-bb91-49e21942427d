# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de operaciones CRUD de ordenes en DynamoDB**.

| | |
|---|---|
| Tema | Persistir ordenes en DynamoDB desde la interfaz |
| Nivel | advanced-l2 |
| Chapter | Frontend |
| Especialidad | Node |
| Stack | TypeScript / NestJS 10 con AWS SDK for JavaScript v3 |
| Patron arquitectonico | API REST modular con arquitectura hexagonal: modelos y errores de dominio, puertos de aplicación y adaptadores HTTP y DynamoDB |
| Tiempo estimado | 10 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `modulo raiz de Nest`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1188.0
- @aws-sdk/lib-dynamodb 3.1188.0
- @nestjs/common 10.4.22
- @nestjs/core 10.4.22
- @nestjs/platform-express 10.4.22
- class-transformer 0.5.1
- class-validator 0.15.1
- reflect-metadata 0.2.2
- rxjs 7.8.2
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial del entorno**: Entorno reproducible con una comprobación de readiness en el componente api y una definición de infraestructura Terraform verificable estáticamente.
- **Fase 2 — Implementación de la creación de órdenes**: Funcionalidad para crear nuevas órdenes en DynamoDB.
- **Fase 3 — Implementación de la lectura de órdenes**: Funcionalidad para leer órdenes existentes en DynamoDB.
- **Fase 4 — Implementación de la actualización de órdenes**: Funcionalidad para actualizar órdenes existentes en DynamoDB.
- **Fase 5 — Implementación de la eliminación de órdenes**: Funcionalidad para eliminar órdenes existentes en DynamoDB.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `api/src/application/runtime/orders-runtime.ts` — La pieza p1 (Validación de configuración y readiness de dependencias, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/infrastructure/dynamodb/dynamodb-order-creator.ts` — La pieza p3 (Persistencia condicional y mapeo de errores de DynamoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `api/src/infrastructure/dynamodb/dynamodb-order-reader.ts` — La pieza p5 (Lectura paginada y mapeo de registros DynamoDB, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/hooks/use-create-order.ts` — La pieza p2 (Orquestación de estado de formularios React contra un puerto, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/hooks/use-orders.ts` — La pieza p4 (Carga de colecciones y estados asíncronos en React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/hooks/use-update-order.ts` — La pieza p6 (Sincronización de actualizaciones remotas con estado React, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/hooks/use-delete-order.ts` — La pieza p8 (Eliminación con confirmación remota y recuperación de estado, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `client/src/features/orders/components/OrderForm.tsx` — absorbida: fuga de la pieza p2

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Archivos que la arquitectura declara (2 de 71)

La propuesta arquitectonica del reto los lista y no llegaron al repo. Crealos con implementacion real, respetando la capa en la que viven:

- [ ] `api/src/acceptance/f4.test.ts`
- [ ] `api/src/acceptance/f5.test.ts`

### Presentes (80)

- `api/package.json`
- `api/tsconfig.json`
- `api/src/config/runtime-config.model.ts`
- `api/src/config/runtime-config.loader.ts`
- `api/src/config/runtime-config.provider.ts`
- `api/src/config/orders-table-name.provider.ts`
- `api/src/infrastructure/dynamodb/dynamodb-client.provider.ts`
- `api/src/domain/orders/order.model.ts`
- `api/src/application/runtime/orders-runtime.ts`
- `api/src/infrastructure/dynamodb/dynamodb-order-creator.ts`
- `api/src/infrastructure/dynamodb/dynamodb-order-reader.ts`
- `api/src/infrastructure/dynamodb/dynamodb-order-updater.ts`
- `api/src/infrastructure/dynamodb/dynamodb-order-remover.ts`
- `api/src/acceptance/f1.test.ts`
- `api/src/acceptance/f2.test.ts`
- `api/src/acceptance/f3.test.ts`
- `api/src/domain/orders/order-item-input.model.ts`
- `api/src/domain/orders/create-order-input.model.ts`
- `api/src/domain/orders/update-order-input.model.ts`
- `api/src/domain/orders/delete-order-result.model.ts`
- `api/src/domain/orders/order-record.ts`
- `api/src/domain/orders/orders.errors.ts`
- `api/src/infrastructure/dynamodb/order.mapper.ts`
- `api/src/application/ports/order-creator.port.ts`
- `api/src/application/ports/order-reader.port.ts`
- `api/src/application/ports/order-updater.port.ts`
- `api/src/application/ports/order-remover.port.ts`
- `api/src/application/ports/storage-health.port.ts`
- `api/src/application/runtime/runtime-status.model.ts`
- `api/src/infrastructure/dynamodb/dynamodb-orders.repository.ts`
- `api/src/infrastructure/dynamodb/dynamodb-storage-health.ts`
- `api/src/infrastructure/http/dto/order-item-input.dto.ts`
- `api/src/infrastructure/http/dto/create-order.dto.ts`
- `api/src/infrastructure/http/dto/update-order.dto.ts`
- `api/src/main.ts`
- `api/src/app.module.ts`
- `api/src/infrastructure/http/orders.controller.ts`
- `api/src/infrastructure/http/health.controller.ts`
- `client/src/main.tsx`
- `client/package.json`
- `client/tsconfig.json`
- `client/vite.config.ts`
- `client/index.html`
- `client/src/vite-env.d.ts`
- `client/src/config/api-config.ts`
- `client/src/features/orders/model/order.ts`
- `client/src/features/orders/model/order-item-input.ts`
- `client/src/features/orders/model/create-order-input.ts`
- `client/src/features/orders/model/update-order-input.ts`
- `client/src/features/orders/model/delete-order-result.ts`
- `client/src/features/orders/hooks/use-create-order.ts`
- `client/src/features/orders/hooks/use-orders.ts`
- `client/src/features/orders/hooks/use-update-order.ts`
- `client/src/features/orders/hooks/use-delete-order.ts`
- `client/src/features/orders/model/order-form.model.ts`
- `client/src/features/orders/ports/orders-api.ts`
- `client/src/features/orders/adapters/orders-api-error.ts`
- `client/src/features/orders/adapters/http-orders-api.ts`
- `client/src/features/orders/utils/order-form.utils.ts`
- `client/src/features/orders/components/OrderStatusBadge.tsx`
- `client/src/features/orders/components/OrdersTable.tsx`
- `client/src/features/orders/components/OrderForm.tsx`
- `client/src/features/orders/components/FeedbackBanner.tsx`
- `client/src/features/orders/components/OrderDetails.tsx`
- `client/src/features/orders/pages/OrdersPage.tsx`
- `client/src/app/App.tsx`
- `infra/README.md`
- `infra/versions.tf`
- `infra/providers.tf`
- `infra/environments/dev/terraform.tfvars`
- `infra/variables.tf`
- `infra/modules/orders-table/main.tf`
- `infra/modules/orders-table/variables.tf`
- `infra/modules/orders-table/outputs.tf`
- `infra/modules/orders-table/access-policy.tf`
- `infra/main.tf`
- `infra/outputs.tf`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `api` (presente)
- `api/src/` (presente)
- `api/src/config/` (presente)
- `api/src/domain/orders/` (presente)
- `api/src/application/ports/` (presente)
- `api/src/application/runtime/` (presente)
- `api/src/infrastructure/dynamodb/` (presente)
- `api/src/infrastructure/http/dto/` (presente)
- `client` (presente)
- `client/src/` (presente)
- `client/src/app/` (presente)
- `client/src/config/` (presente)
- `client/src/features/orders/model/` (presente)
- `client/src/features/orders/ports/` (presente)
- `client/src/features/orders/adapters/` (presente)
- `client/src/features/orders/hooks/` (presente)
- `client/src/features/orders/utils/` (presente)
- `client/src/features/orders/components/` (presente)
- `client/src/features/orders/pages/` (presente)
- `client/src/styles/` (ausente)
- `infra` (presente)
- `infra/.` (ausente)
- `infra/modules/` (presente)
- `infra/modules/orders-table/` (presente)
- `infra/environments/` (presente)
- `infra/environments/local/` (ausente)

## Verificacion

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **API REST modular con arquitectura hexagonal: modelos y errores de dominio, puertos de aplicación y adaptadores HTTP y DynamoDB**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2
- Brecha que el reto ataca: CRUD de ordenes en DynamoDB desde la interfaz
- Mision: Gestionar ordenes

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
