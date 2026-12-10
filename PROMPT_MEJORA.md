# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `api/src/application/runtime/orders-runtime.ts` — La pieza p1 (Validación de configuración y readiness de dependencias, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/dynamodb/dynamodb-order-creator.ts` — La pieza p3 (Persistencia condicional y mapeo de errores de DynamoDB, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `api/src/infrastructure/dynamodb/dynamodb-order-reader.ts` — La pieza p5 (Lectura paginada y mapeo de registros DynamoDB, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/hooks/use-create-order.ts` — La pieza p2 (Orquestación de estado de formularios React contra un puerto, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/hooks/use-orders.ts` — La pieza p4 (Carga de colecciones y estados asíncronos en React, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/hooks/use-update-order.ts` — La pieza p6 (Sincronización de actualizaciones remotas con estado React, fase f4) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/hooks/use-delete-order.ts` — La pieza p8 (Eliminación con confirmación remota y recuperación de estado, fase f5) vive aqui: este archivo es su unico dueno (blueprint v2).
- `client/src/features/orders/components/OrderForm.tsx` — absorbida: fuga de la pieza p2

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

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Archivos que la arquitectura del reto declara y no estan

Creálos con implementacion real, en la capa que les corresponde:

- `api/src/acceptance/f4.test.ts`
- `api/src/acceptance/f5.test.ts`

## Como saber que terminaste

```bash
(cd api && npm install --no-audit --no-fund && npm run build) && (cd client && npm install --no-audit --no-fund && npm run build) && (cd infra && terraform init -backend=false && terraform -chdir=modules/orders-table init -backend=false && terraform validate && terraform -chdir=modules/orders-table validate) && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Frontend, Especialidad Desarrollador, Tecnología React, Advanced L2

### Brecha de conocimiento
CRUD de ordenes en DynamoDB desde la interfaz

### Misión / candidato
Gestionar ordenes

### Reto
- Tema: Persistir ordenes en DynamoDB desde la interfaz
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de operaciones CRUD de ordenes en DynamoDB
- Tiempo estimado: 10 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial del entorno — objetivo: Configurar el entorno de desarrollo para permitir la gestión de órdenes en DynamoDB. — entregable (NO resolver): Entorno reproducible con una comprobación de readiness en el componente api y una definición de infraestructura Terraform verificable estáticamente.
- Fase 2: Implementación de la creación de órdenes — objetivo: Implementar la funcionalidad para crear nuevas órdenes en DynamoDB. — entregable (NO resolver): Funcionalidad para crear nuevas órdenes en DynamoDB.
- Fase 3: Implementación de la lectura de órdenes — objetivo: Implementar la funcionalidad para leer órdenes existentes en DynamoDB. — entregable (NO resolver): Funcionalidad para leer órdenes existentes en DynamoDB.
- Fase 4: Implementación de la actualización de órdenes — objetivo: Implementar la funcionalidad para actualizar órdenes existentes en DynamoDB. — entregable (NO resolver): Funcionalidad para actualizar órdenes existentes en DynamoDB.
- Fase 5: Implementación de la eliminación de órdenes — objetivo: Implementar la funcionalidad para eliminar órdenes existentes en DynamoDB. — entregable (NO resolver): Funcionalidad para eliminar órdenes existentes en DynamoDB.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: api/package.json ===
{
  "name": "reto-nest",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1188.0",
    "@aws-sdk/lib-dynamodb": "3.1188.0",
    "@nestjs/common": "10.4.22",
    "@nestjs/core": "10.4.22",
    "@nestjs/platform-express": "10.4.22",
    "class-transformer": "0.5.1",
    "class-validator": "0.15.1",
    "reflect-metadata": "0.2.2",
    "rxjs": "7.8.2"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: api/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: api/src/config/runtime-config.model.ts ===
/**
 * Contrato de configuración que necesita el proceso para resolver la tabla de
 * órdenes y construir el acceso a DynamoDB. Los valores concretos se obtienen
 * desde el entorno en el loader; este módulo no conoce process.env.
 */
export interface RuntimeConfig {
  readonly awsRegion: string;
  readonly ordersTableName: string;
  readonly dynamoDbEndpoint?: string;
}

export interface RuntimeEnvironment {
  readonly [key: string]: string | undefined;
}

export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_ORDERS_TABLE_NAME = 'orders';

export const RUNTIME_CONFIG_ENV_KEYS = {
  awsRegion: ['AWS_REGION', 'AWS_DEFAULT_REGION'],
  ordersTableName: [
    'ORDERS_TABLE_NAME',
    'ORDERS_TABLE',
    'DYNAMODB_TABLE_NAME',
    'DYNAMODB_TABLE',
    'TABLE_NAME',
  ],
  dynamoDbEndpoint: [
    'DYNAMODB_ENDPOINT',
    'AWS_ENDPOINT_URL_DYNAMODB',
    'AWS_ENDPOINT_URL',
  ],
} as const;

export type RuntimeConfigKey = keyof RuntimeConfig;
export type RuntimeConfigEnvironmentGroup = keyof typeof RUNTIME_CONFIG_ENV_KEYS;

// === ARCHIVO: api/src/config/runtime-config.loader.ts ===
import {
  DEFAULT_AWS_REGION,
  DEFAULT_ORDERS_TABLE_NAME,
  RUNTIME_CONFIG_ENV_KEYS,
  RuntimeConfig,
  RuntimeEnvironment,
} from './runtime-config.model';

const AWS_REGION_PATTERN = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;
const TABLE_NAME_PATTERN = /^[A-Za-z0-9_.-]{3,255}$/;

export class RuntimeConfigValidationError extends Error {
  readonly issues: readonly string[];

  constructor(issues: readonly string[]) {
    super(`Configuración de ejecución inválida: ${issues.join('; ')}`);
    this.name = 'RuntimeConfigValidationError';
    this.issues = [...issues];
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export { RuntimeConfigValidationError as RuntimeConfigError };

function firstNonBlank(
  environment: RuntimeEnvironment,
  keys: readonly string[],
): string | undefined {
  for (const key of keys) {
    const value = environment[key]?.trim();
    if (value) {
      return value;
    }
  }
  return undefined;
}

function normalizeEndpoint(
  rawValue: string,
  issues: string[],
): string | undefined {
  const value = rawValue.trim().replace(/\/+$/, '');

  try {
    const endpoint = new URL(value);
    if (endpoint.protocol !== 'http:' && endpoint.protocol !== 'https:') {
      issues.push('El endpoint de DynamoDB debe usar HTTP o HTTPS');
      return undefined;
    }
    if (endpoint.username || endpoint.password) {
      issues.push('El endpoint de DynamoDB no debe contener credenciales');
      return undefined;
    }
    if (endpoint.search || endpoint.hash) {
      issues.push('El endpoint de DynamoDB no debe contener query ni fragmento');
      return undefined;
    }
    return value;
  } catch {
    issues.push(`El endpoint de DynamoDB no es una URL válida: ${rawValue}`);
    return undefined;
  }
}

/**
 * Carga valores de entorno, aplica valores locales seguros y rechaza valores
 * presentes pero inválidos. Las credenciales AWS no se leen aquí: las resuelve
 * la cadena estándar del SDK sin exponerlas en la configuración de la aplicación.
 */
export function loadRuntimeConfig(
  environment: RuntimeEnvironment = process.env,
): RuntimeConfig {
  const issues: string[] = [];

  const configuredRegion = firstNonBlank(
    environment,
    RUNTIME_CONFIG_ENV_KEYS.awsRegion,
  );
  const awsRegion = configuredRegion ?? DEFAULT_AWS_REGION;
  if (!AWS_REGION_PATTERN.test(awsRegion)) {
    issues.push(`La región AWS no tiene un formato válido: ${awsRegion}`);
  }

  const configuredTableName = firstNonBlank(
    environment,
    RUNTIME_CONFIG_ENV_KEYS.ordersTableName,
  );
  const ordersTableName = configuredTableName ?? DEFAULT_ORDERS_TABLE_NAME;
  if (!TABLE_NAME_PATTERN.test(ordersTableName)) {
    issues.push(
      `El nombre de la tabla de órdenes no es válido: ${ordersTableName}`,
    );
  }

  const configuredEndpoint = firstNonBlank(
    environment,
    RUNTIME_CONFIG_ENV_KEYS.dynamoDbEndpoint,
  );
  const dynamoDbEndpoint = configuredEndpoint
    ? normalizeEndpoint(configuredEndpoint, issues)
    : undefined;

  if (issues.length > 0) {
    throw new RuntimeConfigValidationError(issues);
  }

  return Object.freeze({
    awsRegion,
    ordersTableName,
    ...(dynamoDbEndpoint ? { dynamoDbEndpoint } : {}),
  });
}

export const readRuntimeConfig = loadRuntimeConfig;
export const parseRuntimeConfig = loadRuntimeConfig;

// === ARCHIVO: api/src/config/runtime-config.provider.ts ===
import type { Provider } from '@nestjs/common';
import { RuntimeConfig, RuntimeEnvironment } from './runtime-config.model';
import { loadRuntimeConfig } from './runtime-config.loader';

export const RUNTIME_CONFIG = 'RUNTIME_CONFIG';
export const RUNTIME_CONFIG_TOKEN = RUNTIME_CONFIG;

/**
 * La factoría es pura respecto del contenedor: recibe una fuente de entorno
 * opcional y permite sustituirla en pruebas sin alterar el provider productivo.
 */
export function runtimeConfigFactory(
  environment: RuntimeEnvironment = process.env,
): RuntimeConfig {
  return loadRuntimeConfig(environment);
}

export const runtimeConfigProvider: Provider = {
  provide: RUNTIME_CONFIG,
  useFactory: runtimeConfigFactory,
};

export const runtimeConfigProviders: Provider[] = [runtimeConfigProvider];
export const RuntimeConfigProvider = runtimeConfigProvider;
export const RUNTIME_CONFIG_PROVIDER = runtimeConfigProvider;

export default runtimeConfigProvider;

// === ARCHIVO: api/src/config/orders-table-name.provider.ts ===
import type { Provider } from '@nestjs/common';
import { RuntimeConfigValidationError } from './runtime-config.loader';
import { RuntimeConfig } from './runtime-config.model';
import { RUNTIME_CONFIG } from './runtime-config.provider';

export const ORDERS_TABLE_NAME = 'ORDERS_TABLE_NAME';
export const ORDERS_TABLE_NAME_TOKEN = ORDERS_TABLE_NAME;

/**
 * El nombre de tabla es un valor de configuración, no una constante de los
 * adaptadores. Se valida nuevamente en la frontera para detectar providers de
 * prueba o configuraciones construidas manualmente que entreguen un valor vacío.
 */
export function resolveOrdersTableName(config: RuntimeConfig): string {
  if (!config || typeof config.ordersTableName !== 'string') {
    throw new RuntimeConfigValidationError([
      'No se pudo resolver el nombre de la tabla de órdenes',
    ]);
  }

  const tableName = config.ordersTableName.trim();
  if (!tableName) {
    throw new RuntimeConfigValidationError([
      'El nombre de la tabla de órdenes no puede estar vacío',
    ]);
  }

  return tableName;
}

export const ordersTableNameProvider: Provider = {
  provide: ORDERS_TABLE_NAME,
  useFactory: resolveOrdersTableName,
  inject: [RUNTIME_CONFIG],
};

export const ordersTableNameProviders: Provider[] = [ordersTableNameProvider];
export const OrdersTableNameProvider = ordersTableNameProvider;
export const ORDERS_TABLE_NAME_PROVIDER = ordersTableNameProvider;

export default ordersTableNameProvider;

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamodb-client.provider.ts ===
import {
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import type { Provider } from '@nestjs/common';
import { RuntimeConfigValidationError } from '../../config/runtime-config.loader';
import { RuntimeConfig } from '../../config/runtime-config.model';
import { RUNTIME_CONFIG } from '../../config/runtime-config.provider';

export const DYNAMODB_DOCUMENT_CLIENT = 'DYNAMODB_DOCUMENT_CLIENT';
export const DYNAMODB_DOCUMENT_CLIENT_TOKEN = DYNAMODB_DOCUMENT_CLIENT;
export const DYNAMODB_DOC_CLIENT = DYNAMODB_DOCUMENT_CLIENT;
export const DYNAMODB_CLIENT = DYNAMODB_DOCUMENT_CLIENT;
export const DYNAMODB_CLIENT_TOKEN = DYNAMODB_DOCUMENT_CLIENT;

/**
 * Construye un único cliente documental para los adaptadores de persistencia.
 * No se declaran credenciales: en local las aporta el entorno y en AWS las
 * resuelve la cadena estándar del SDK, incluidos roles de ejecución.
 */
export function createDynamoDBDocumentClient(
  config: RuntimeConfig,
): DynamoDBDocumentClient {
  if (!config || typeof config.awsRegion !== 'string') {
    throw new RuntimeConfigValidationError([
      'No se pudo resolver la región para el cliente de DynamoDB',
    ]);
  }

  const region = config.awsRegion.trim();
  if (!region) {
    throw new RuntimeConfigValidationError([
      'La región del cliente de DynamoDB no puede estar vacía',
    ]);
  }

  const clientConfiguration: DynamoDBClientConfig = { region };
  const endpoint = config.dynamoDbEndpoint?.trim();
  if (endpoint) {
    clientConfiguration.endpoint = endpoint;
  }

  const client = new DynamoDBClient(clientConfiguration);

  return DynamoDBDocumentClient.from(client, {
    marshallOptions: {
      removeUndefinedValues: true,
      convertClassInstanceToMap: true,
    },
    unmarshallOptions: {
      wrapNumbers: false,
    },
  });
}

export const dynamoDBDocumentClientProvider: Provider = {
  provide: DYNAMODB_DOCUMENT_CLIENT,
  useFactory: createDynamoDBDocumentClient,
  inject: [RUNTIME_CONFIG],
};

export const dynamodbDocumentClientProvider = dynamoDBDocumentClientProvider;

export const dynamoDBDocumentClientProviders: Provider[] = [
  dynamoDBDocumentClientProvider,
];

export const dynamoDBClientProvider = dynamoDBDocumentClientProvider;
export const dynamoDbDocumentClientProvider = dynamoDBDocumentClientProvider;
export const dynamoDbClientProvider = dynamoDBDocumentClientProvider;
export const DynamoDBDocumentClientProvider = dynamoDBDocumentClientProvider;
export const DynamoDBClientProvider = dynamoDBDocumentClientProvider;
export const DYNAMODB_CLIENT_PROVIDER = dynamoDBDocumentClientProvider;
export const dynamoDBClientProviders = dynamoDBDocumentClientProviders;
export const dynamoDBProviders = dynamoDBDocumentClientProviders;

export default dynamoDBDocumentClientProvider;

// === ARCHIVO: api/src/domain/orders/order.model.ts ===
export const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const OrderStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const;

export const ORDER_STATUS = OrderStatus;

export interface OrderItemData {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderData {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Los modelos conservan únicamente datos públicos para que los mappers puedan
 * trabajar con objetos literales o con instancias sin acoplarse al transporte.
 */
export class OrderItem {
  public productId: string;
  public quantity: number;
  public unitPrice: number;

  constructor(data: OrderItemData);
  constructor(productId: string, quantity: number, unitPrice: number);
  constructor(
    dataOrProductId: OrderItemData | string,
    quantity?: number,
    unitPrice?: number,
  ) {
    if (typeof dataOrProductId === 'string') {
      this.productId = dataOrProductId;
      this.quantity = quantity ?? 0;
      this.unitPrice = unitPrice ?? 0;
      return;
    }

    this.productId = dataOrProductId.productId;
    this.quantity = dataOrProductId.quantity;
    this.unitPrice = dataOrProductId.unitPrice;
  }
}

export class Order {
  public orderId: string;
  public customerName: string;
  public items: OrderItem[];
  public status: OrderStatus;
  public total: number;
  public createdAt: string;
  public updatedAt: string;

  constructor(data: OrderData);
  constructor(
    orderId: string,
    customerName: string,
    items: OrderItem[],
    status: OrderStatus,
    total: number,
    createdAt: string,
    updatedAt: string,
  );
  constructor(
    dataOrOrderId: OrderData | string,
    customerName?: string,
    items: OrderItem[] = [],
    status: OrderStatus = ORDER_STATUSES[0],
    total = 0,
    createdAt?: string,
    updatedAt?: string,
  ) {
    if (typeof dataOrOrderId !== 'string') {
      this.orderId = dataOrOrderId.orderId;
      this.customerName = dataOrOrderId.customerName;
      this.items = [...dataOrOrderId.items];
      this.status = dataOrOrderId.status;
      this.total = dataOrOrderId.total;
      this.createdAt = dataOrOrderId.createdAt;
      this.updatedAt = dataOrOrderId.updatedAt;
      return;
    }

    this.orderId = dataOrOrderId;
    this.customerName = customerName ?? '';
    this.items = items;
    this.status = status;
    this.total = total;
    this.createdAt = createdAt ?? '';
    this.updatedAt = updatedAt ?? this.createdAt;
  }
}

export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === 'string' &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

export function normalizeMoney(value: number): number {
  if (!Number.isFinite(value)) {
    throw new RangeError('El importe debe ser un número finito');
  }
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function calculateOrderTotal(
  items: ReadonlyArray<Pick<OrderItem, 'quantity' | 'unitPrice'>>,
): number {
  const total = items.reduce((accumulator, item) => {
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new RangeError('La cantidad de cada ítem debe ser un entero positivo');
    }
    if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
      throw new RangeError('El precio unitario de cada ítem debe ser válido');
    }
    return accumulator + item.quantity * item.unitPrice;
  }, 0);

  return normalizeMoney(total);
}

// === ARCHIVO: api/src/application/runtime/orders-runtime.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { RuntimeConfig } from '../../config/runtime-config.model';
import { StorageHealthPort } from '../ports/storage-health.port';
import { RuntimeStatus } from './runtime-status.model';

export type StorageFailureKind = 'ACCESS' | 'CONNECTIVITY' | 'UNKNOWN';

/**
 * Forma estructural mínima de la sonda de almacenamiento. El runtime solo
 * necesita una operación de verificación; el adaptador concreto puede exponerla
 * con el nombre que defina el puerto.
 */
export interface StorageHealthProbe {
  check(): Promise<unknown>;
}

export class RuntimeConfigurationError extends Error {
  readonly missingFields: readonly string[];

  constructor(missingFields: readonly string[]) {
    super(
      `Configuración de runtime incompleta: faltan ${missingFields.join(', ')}`,
    );
    this.name = 'RuntimeConfigurationError';
    this.missingFields = [...missingFields];
  }
}

export class StorageReadinessError extends Error {
  readonly kind: StorageFailureKind;
  readonly reason: string;

  constructor(kind: StorageFailureKind, reason: string) {
    super(`Readiness de almacenamiento fallida (${kind}): ${reason}`);
    this.name = 'StorageReadinessError';
    this.kind = kind;
    this.reason = reason;
  }
}

export {
  RuntimeConfigurationError as ConfigurationError,
  StorageReadinessError as StorageUnavailableError,
};

const SENSITIVE_WORD_PATTERN =
  /secret|token|credential|password|authorization|access[_-]?key/i;
const SAFE_DESCRIPTOR_PATTERN = /^[A-Za-z0-9_.-]{1,64}$/;

const FAILURE_REASONS: Record<StorageFailureKind, string> = {
  ACCESS:
    'El acceso al almacenamiento de órdenes fue rechazado; revisa los permisos del rol o de las credenciales configuradas.',
  CONNECTIVITY:
    'No fue posible conectar con el almacenamiento de órdenes dentro del tiempo esperado.',
  UNKNOWN:
    'No fue posible verificar la disponibilidad del almacenamiento de órdenes.',
};

/**
 * Orquesta la validación de configuración y la sonda de dependencias. No
 * conoce el adaptador HTTP ni el cliente de DynamoDB: recibe la configuración
 * ya cargada y un puerto de salud inyectado, lo que permite aislar la fase con
 * dobles en memoria.
 */
export class OrdersRuntime {
  constructor(
    private readonly config: RuntimeConfig,
    private readonly storageHealth: StorageHealthPort | StorageHealthProbe,
  ) {}

  async assertReady(): Promise<RuntimeStatus> {
    throw new Error('TODO(reto): assertReady');
  }

  private findMissingConfigurationFields(): string[] {
    throw new Error('TODO(reto): findMissingConfigurationFields');
  }

  private async probeStorage(): Promise<unknown> {
    throw new Error('TODO(reto): probeStorage');
  }

  private interpretProbeResult(result: unknown): { up: boolean } {
    if (result === undefined || result === null || result === true) {
      return { up: true };
    }
    if (result === false) {
      return { up: false };
    }
    if (typeof result === 'string') {
      return { up: ['UP', 'OK', 'READY', 'HEALTHY'].includes(result.toUpperCase()) };
    }
    if (typeof result === 'object') {
      const record = result as Record<string, unknown>;
      const rawStatus = record.status ?? record.state ?? record.health;
      if (typeof rawStatus === 'string') {
        return {
          up: ['UP', 'OK', 'READY', 'HEALTHY', 'PASS'].includes(
            rawStatus.toUpperCase(),
          ),
        };
      }
      if (typeof record.ok === 'boolean') {
        return { up: record.ok };
      }
    }
    return { up: true };
  }
}

function collectErrorText(error: unknown): string {
  if (error instanceof Error) {
    const code = (error as { code?: unknown }).code;
    return `${error.name} ${error.message} ${
      typeof code === 'string' ? code : ''
    }`;
  }
  if (typeof error === 'string') {
    return error;
  }
  return '';
}

function classifyStorageFailure(error: unknown): StorageFailureKind {
  const text = collectErrorText(error).toLowerCase();

  if (
    /accessdenied|access denied|unauthorized|forbidden|\b403\b|credential|signature|token|auth/.test(
      text,
    )
  ) {
    return 'ACCESS';
  }
  if (
    /timeout|timed out|etimedout|econnrefused|econnreset|enotfound|eai_again|network|socket|connect/.test(
      text,
    )
  ) {
    return 'CONNECTIVITY';
  }
  return 'UNKNOWN';
}

/**
 * Construye una descripción pública a partir de metadatos no sensibles. El
 * mensaje y la causa cruda del error original nunca se copian: pueden incluir
 * credenciales, endpoints con datos de sesión o material de conexión.
 */
function buildPublicReason(error: unknown): string {
  const kind = classifyStorageFailure(error);
  const descriptors: string[] = [];

  if (error && typeof error === 'object') {
    const code = (error as { code?: unknown }).code;
    const name = (error as { name?: unknown }).name;

    if (
      typeof code === 'string' &&
      SAFE_DESCRIPTOR_PATTERN.test(code) &&
      !SENSITIVE_WORD_PATTERN.test(code)
    ) {
      descriptors.push(`código=${code}`);
    }
    if (
      typeof name === 'string' &&
      SAFE_DESCRIPTOR_PATTERN.test(name) &&
      !SENSITIVE_WORD_PATTERN.test(name)
    ) {
      descriptors.push(`tipo=${name}`);
    }
  }

  const detail =
    descriptors.length > 0 ? ` Detalle técnico: ${descriptors.join(', ')}.` : '';
  return `${FAILURE_REASONS[kind]}${detail}`;
}

/**
 * Envuelve la invocación de la sonda para convertir cualquier rechazo en un
 * error de readiness sanitizado y distinguible de la configuración inválida.
 */
export async function assertStorageReady(
  config: RuntimeConfig,
  storageHealth: StorageHealthPort | StorageHealthProbe,
): Promise<RuntimeStatus> {
  const runtime = new OrdersRuntime(config, storageHealth);
  try {
    return await runtime.assertReady();
  } catch (error) {
    if (
      error instanceof RuntimeConfigurationError ||
      error instanceof StorageReadinessError
    ) {
      throw error;
    }
    throw new StorageReadinessError(
      classifyStorageFailure(error),
      buildPublicReason(error),
    );
  }
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamodb-order-creator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';
import { PutCommand } from '@aws-sdk/lib-dynamodb';
import { CreateOrderInput } from '../../domain/orders/create-order-input.model';
import {
  calculateOrderTotal,
  Order,
  OrderItem,
} from '../../domain/orders/order.model';

export interface DynamoDbClientLike {
  send(command: unknown): Promise<unknown>;
}

export class OrderValidationError extends Error {
  readonly issues: readonly string[];

  constructor(issues: readonly string[]) {
    super(`El pedido no es válido: ${issues.join(', ')}`);
    this.name = 'OrderValidationError';
    this.issues = [...issues];
  }
}

export class OrderConflictError extends Error {
  readonly orderId: string;

  constructor(orderId: string) {
    super(`El pedido ${orderId} ya existe y no puede sobrescribirse`);
    this.name = 'OrderConflictError';
    this.orderId = orderId;
  }
}

export class OrderStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderStorageError';
  }
}

export {
  OrderConflictError as OrderAlreadyExistsError,
  OrderValidationError as CreateOrderValidationError,
  OrderStorageError as OrderPersistenceError,
};

/**
 * Adaptador de escritura que implementa la creación condicional de pedidos.
 * Recibe el cliente documental ya construido para que las pruebas puedan
 * inyectar un doble que capture el comando sin abrir conexiones reales.
 */
export class DynamoDbOrderCreator {
  private readonly client: DynamoDbClientLike;
  private readonly tableName: string;

  constructor(
    client: DynamoDbClientLike,
    tableNameOrOptions?:
      | string
      | { tableName?: string; ordersTableName?: string },
  ) {
    this.client = client;
    if (typeof tableNameOrOptions === 'string') {
      this.tableName = tableNameOrOptions;
    } else {
      this.tableName =
        tableNameOrOptions?.tableName ??
        tableNameOrOptions?.ordersTableName ??
        'orders';
    }
  }

  async create(input: CreateOrderInput): Promise<Order> {
    throw new Error('TODO(reto): create');
  }

  private validate(input: CreateOrderInput): string[] {
    throw new Error('TODO(reto): validate');
  }

  private buildOrder(input: CreateOrderInput): Order {
    throw new Error('TODO(reto): buildOrder');
  }
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  const name = (error as { name?: unknown }).name;
  const code = (error as { code?: unknown }).code;
  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException'
  );
}

function describeStorageFailure(error: unknown): string {
  if (error && typeof error === 'object') {
    const code = (error as { code?: unknown }).code;
    if (
      typeof code === 'string' &&
      /^[A-Za-z0-9_.-]{1,64}$/.test(code) &&
      !/secret|token|credential|password|key/i.test(code)
    ) {
      return `código=${code}`;
    }
  }
  return 'error del cliente de DynamoDB';
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamodb-order-reader.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ScanCommand } from '@aws-sdk/lib-dynamodb';
import {
  calculateOrderTotal,
  isOrderStatus,
  Order,
  OrderItem,
} from '../../domain/orders/order.model';

export interface DynamoDbClientLike {
  send(command: unknown): Promise<unknown>;
}

export class OrderStorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'OrderStorageError';
  }
}

export { OrderStorageError as OrderReadStorageError };

interface ScanPage {
  Items?: unknown;
  LastEvaluatedKey?: unknown;
}

/**
 * Adaptador de lectura que recorre todas las páginas de la tabla y recién
 * resuelve cuando el listado completo fue recuperado. Si una página falla, el
 * error se propaga y nunca se devuelve una lista parcial exitosa.
 */
export class DynamoDbOrderReader {
  private readonly client: DynamoDbClientLike;
  private readonly tableName: string;

  constructor(
    client: DynamoDbClientLike,
    tableNameOrOptions?:
      | string
      | { tableName?: string; ordersTableName?: string },
  ) {
    this.client = client;
    if (typeof tableNameOrOptions === 'string') {
      this.tableName = tableNameOrOptions;
    } else {
      this.tableName =
        tableNameOrOptions?.tableName ??
        tableNameOrOptions?.ordersTableName ??
        'orders';
    }
  }

  async list(): Promise<Order[]> {
    throw new Error('TODO(reto): list');
  }

  private readContinuationToken(value: unknown): Record<string, unknown> | undefined {
    throw new Error('TODO(reto): readContinuationToken');
  }

  private toOrder(record: unknown): Order {
    if (record instanceof Order) {
      return new Order(record);
    }
    if (!record || typeof record !== 'object') {
      throw new OrderStorageError('Registro de pedido inválido en DynamoDB');
    }

    const data = record as Record<string, unknown>;
    const rawItems = Array.isArray(data.items) ? data.items : [];
    const items = rawItems.map((rawItem) => this.toOrderItem(rawItem));
    const createdAt =
      typeof data.createdAt === 'string' ? data.createdAt : '';
    const status = isOrderStatus(data.status) ? data.status : 'PENDING';
    const total =
      typeof data.total === 'number' && Number.isFinite(data.total)
        ? data.total
        : calculateOrderTotal(items);

    return new Order({
      orderId: typeof data.orderId === 'string' ? data.orderId : '',
      customerName:
        typeof data.customerName === 'string' ? data.customerName : '',
      items,
      status,
      total,
      createdAt,
      updatedAt:
        typeof data.updatedAt === 'string' ? data.updatedAt : createdAt,
    });
  }

  private toOrderItem(record: unknown): OrderItem {
    if (record instanceof OrderItem) {
      return new OrderItem(record);
    }
    const data =
      record && typeof record === 'object'
        ? (record as Record<string, unknown>)
        : {};

    return new OrderItem({
      productId: typeof data.productId === 'string' ? data.productId : '',
      quantity: Number(data.quantity),
      unitPrice: Number(data.unitPrice),
    });
  }
}

function describeStorageFailure(error: unknown): string {
  if (error && typeof error === 'object') {
    const code = (error as { code?: unknown }).code;
    if (
      typeof code === 'string' &&
      /^[A-Za-z0-9_.-]{1,64}$/.test(code) &&
      !/secret|token|credential|password|key/i.test(code)
    ) {
      return `código=${code}`;
    }
  }
  return 'error del cliente de DynamoDB';
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamodb-order-updater.ts ===
import { UpdateCommand } from '@aws-sdk/lib-dynamodb';
import type { OrderUpdaterPort } from '../../application/ports/order-updater.port';
import type { UpdateOrderInput } from '../../domain/orders/update-order-input.model';
import {
  Order,
  OrderItem,
  calculateOrderTotal,
  isOrderStatus,
  normalizeMoney,
} from '../../domain/orders/order.model';
import { OrderNotFoundError } from '../../domain/orders/orders.errors';

export interface DynamoDbOrderUpdaterClient {
  send(command: unknown): Promise<unknown>;
}

export interface DynamoDbOrderUpdaterOptions {
  tableName?: string;
  ordersTableName?: string;
  now?: () => Date;
}

const CONDITIONAL_ORDER_EXISTS = 'attribute_exists(#orderId)';

export class DynamoDbOrderUpdater implements OrderUpdaterPort {
  private readonly client: DynamoDbOrderUpdaterClient;
  private readonly tableName: string;
  private readonly now: () => Date;

  constructor(
    client: DynamoDbOrderUpdaterClient,
    tableNameOrOptions?: string | DynamoDbOrderUpdaterOptions,
  ) {
    if (!client || typeof client.send !== 'function') {
      throw new TypeError('Se requiere un cliente de DynamoDB con operación send');
    }

    this.client = client;

    if (typeof tableNameOrOptions === 'string') {
      this.tableName = resolveTableName(tableNameOrOptions);
      this.now = () => new Date();
      return;
    }

    this.tableName = resolveTableName(
      tableNameOrOptions?.tableName ?? tableNameOrOptions?.ordersTableName,
    );
    this.now =
      typeof tableNameOrOptions?.now === 'function'
        ? tableNameOrOptions.now
        : () => new Date();
  }

  async update(id: string, input: UpdateOrderInput): Promise<Order> {
    const orderId = typeof id === 'string' ? id.trim() : '';
    if (!orderId) {
      throw new OrderNotFoundError(id);
    }
    if (!input || typeof input !== 'object') {
      throw new TypeError('Los datos de actualización son obligatorios');
    }

    const attributeNames: Record<string, string> = {
      '#orderId': 'orderId',
      '#updatedAt': 'updatedAt',
    };
    const attributeValues: Record<string, unknown> = {
      ':updatedAt': this.now().toISOString(),
    };
    const assignments: string[] = ['#updatedAt = :updatedAt'];

    if (input.customerName !== undefined) {
      const customerName = normalizeCustomerName(input.customerName);
      attributeNames['#customerName'] = 'customerName';
      attributeValues[':customerName'] = customerName;
      assignments.push('#customerName = :customerName');
    }

    if (input.items !== undefined) {
      const items = normalizeInputItems(input.items);
      attributeNames['#items'] = 'items';
      attributeNames['#total'] = 'total';
      attributeValues[':items'] = items;
      attributeValues[':total'] = calculateOrderTotal(items);
      assignments.push('#items = :items');
      assignments.push('#total = :total');
    }

    if (input.status !== undefined) {
      if (!isOrderStatus(input.status)) {
        throw new RangeError('El estado de la orden no es válido');
      }
      attributeNames['#status'] = 'status';
      attributeValues[':status'] = input.status;
      assignments.push('#status = :status');
    }

    let response: unknown;
    try {
      response = await this.client.send(
        new UpdateCommand({
          TableName: this.tableName,
          Key: { orderId },
          UpdateExpression: `SET ${assignments.join(', ')}`,
          ConditionExpression: CONDITIONAL_ORDER_EXISTS,
          ExpressionAttributeNames: attributeNames,
          ExpressionAttributeValues: attributeValues,
          ReturnValues: 'ALL_NEW',
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderNotFoundError(orderId);
      }
      throw error;
    }

    const attributes = readReturnedAttributes(response);
    if (!attributes) {
      throw new Error('DynamoDB no devolvió la orden actualizada');
    }

    return mapOrder(attributes);
  }
}

function resolveTableName(candidate?: string): string {
  if (typeof candidate === 'string' && candidate.trim().length > 0) {
    return candidate.trim();
  }

  const configuredTableName = process.env.ORDERS_TABLE_NAME;
  if (typeof configuredTableName === 'string' && configuredTableName.trim().length > 0) {
    return configuredTableName.trim();
  }

  return 'orders';
}

function normalizeCustomerName(value: unknown): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new RangeError('El nombre del cliente es obligatorio');
  }
  return value.trim();
}

function normalizeInputItems(value: unknown): OrderItem[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new RangeError('La orden debe contener al menos un ítem');
  }

  return value.map((rawItem, index) => normalizeItem(rawItem, index, 'ítem'));
}

function normalizeItem(value: unknown, index: number, label: string): OrderItem {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new RangeError(`El ${label} ${index + 1} no es válido`);
  }

  const record = value as Record<string, unknown>;
  if (typeof record.productId !== 'string' || record.productId.trim().length === 0) {
    throw new RangeError(`El productId del ${label} ${index + 1} es obligatorio`);
  }
  if (
    typeof record.quantity !== 'number' ||
    !Number.isInteger(record.quantity) ||
    record.quantity <= 0
  ) {
    throw new RangeError(`La cantidad del ${label} ${index + 1} debe ser positiva`);
  }
  if (
    typeof record.unitPrice !== 'number' ||
    !Number.isFinite(record.unitPrice) ||
    record.unitPrice < 0
  ) {
    throw new RangeError(`El precio del ${label} ${index + 1} no es válido`);
  }

  return new OrderItem({
    productId: record.productId,
    quantity: record.quantity,
    unitPrice: normalizeMoney(record.unitPrice),
  });
}

function readReturnedAttributes(
  response: unknown,
): Record<string, unknown> | undefined {
  if (!response || typeof response !== 'object' || Array.isArray(response)) {
    return undefined;
  }

  const attributes = (response as { Attributes?: unknown }).Attributes;
  if (!attributes || typeof attributes !== 'object' || Array.isArray(attributes)) {
    return undefined;
  }

  return attributes as Record<string, unknown>;
}

function mapOrder(attributes: Record<string, unknown>): Order {
  const orderId = requiredString(attributes.orderId, 'orderId');
  const customerName = requiredString(attributes.customerName, 'customerName');
  const createdAt = requiredString(attributes.createdAt, 'createdAt');
  const updatedAt = requiredString(attributes.updatedAt, 'updatedAt');

  if (!isOrderStatus(attributes.status)) {
    throw new Error('El estado persistido de la orden no es válido');
  }

  const items = readPersistedItems(attributes.items);
  const total =
    typeof attributes.total === 'number' && Number.isFinite(attributes.total)
      ? normalizeMoney(attributes.total)
      : calculateOrderTotal(items);

  return new Order({
    orderId,
    customerName,
    items,
    status: attributes.status,
    total,
    createdAt,
    updatedAt,
  });
}

function readPersistedItems(value: unknown): OrderItem[] {
  if (!Array.isArray(value)) {
    throw new Error('Los ítems persistidos de la orden no son válidos');
  }
  return value.map((item, index) => normalizeItem(item, index, 'ítem persistido'));
}

function requiredString(value: unknown, fieldName: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new Error(`El atributo persistido ${fieldName} no es válido`);
  }
  return value;
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }

  const name = (error as { name?: unknown }).name;
  const code = (error as { code?: unknown }).code;
  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException'
  );
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamodb-order-remover.ts ===
import { DeleteCommand } from '@aws-sdk/lib-dynamodb';
import type { OrderRemoverPort } from '../../application/ports/order-remover.port';
import { OrderNotFoundError } from '../../domain/orders/orders.errors';

export interface DynamoDbOrderRemoverClient {
  send(command: unknown): Promise<unknown>;
}

export interface DynamoDbOrderRemoverOptions {
  tableName?: string;
  ordersTableName?: string;
}

const CONDITIONAL_ORDER_EXISTS = 'attribute_exists(#orderId)';

export class DynamoDbOrderRemover implements OrderRemoverPort {
  private readonly client: DynamoDbOrderRemoverClient;
  private readonly tableName: string;

  constructor(
    client: DynamoDbOrderRemoverClient,
    tableNameOrOptions?: string | DynamoDbOrderRemoverOptions,
  ) {
    if (!client || typeof client.send !== 'function') {
      throw new TypeError('Se requiere un cliente de DynamoDB con operación send');
    }

    this.client = client;

    if (typeof tableNameOrOptions === 'string') {
      this.tableName = resolveTableName(tableNameOrOptions);
      return;
    }

    this.tableName = resolveTableName(
      tableNameOrOptions?.tableName ?? tableNameOrOptions?.ordersTableName,
    );
  }

  async remove(id: string): Promise<void> {
    const orderId = typeof id === 'string' ? id.trim() : '';
    if (!orderId) {
      throw new OrderNotFoundError(id);
    }

    try {
      await this.client.send(
        new DeleteCommand({
          TableName: this.tableName,
          Key: { orderId },
          ConditionExpression: CONDITIONAL_ORDER_EXISTS,
          ExpressionAttributeNames: {
            '#orderId': 'orderId',
          },
          ReturnValues: 'NONE',
        }),
      );
    } catch (error) {
      if (isConditionalCheckFailed(error)) {
        throw new OrderNotFoundError(orderId);
      }
      throw error;
    }
  }
}

function resolveTableName(candidate?: string): string {
  if (typeof candidate === 'string' && candidate.trim().length > 0) {
    return candidate.trim();
  }

  const configuredTableName = process.env.ORDERS_TABLE_NAME;
  if (typeof configuredTableName === 'string' && configuredTableName.trim().length > 0) {
    return configuredTableName.trim();
  }

  return 'orders';
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }

  const name = (error as { name?: unknown }).name;
  const code = (error as { code?: unknown }).code;
  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException'
  );
}

// === ARCHIVO: api/src/acceptance/f1.test.ts ===
import {
  OrdersRuntime,
  RuntimeConfigurationError,
  StorageReadinessError,
} from '../application/runtime/orders-runtime';
import { RuntimeConfig } from '../config/runtime-config.model';

function buildConfig(overrides: Record<string, unknown> = {}): RuntimeConfig {
  return {
    awsRegion: 'us-east-1',
    ordersTableName: 'orders-table',
    ...overrides,
  } as RuntimeConfig;
}

describe('OrdersRuntime', () => {
  it('reports a ready environment', async () => {
    const check = jest.fn().mockResolvedValue({ status: 'UP' });
    const runtime = new OrdersRuntime(buildConfig(), { check } as never);

    const status = await runtime.assertReady();

    expect(status.status).toBe('READY');
    expect(status.checks.length).toBeGreaterThan(0);
    expect(status.checks.every((entry) => entry.status === 'UP')).toBe(true);
    expect(status.timestamp).toEqual(expect.any(String));
    expect(JSON.stringify(status)).toContain('orders-table');
    expect(JSON.stringify(status)).not.toMatch(
      /secret|credential|password|token/i,
    );
    expect(check).toHaveBeenCalledTimes(1);
  });

  it('fails readiness when required configuration is missing', async () => {
    const check = jest.fn();
    const runtime = new OrdersRuntime(
      buildConfig({ ordersTableName: '' }),
      { check } as never,
    );

    await expect(runtime.assertReady()).rejects.toBeInstanceOf(
      RuntimeConfigurationError,
    );
    await expect(runtime.assertReady()).rejects.toThrow(/ordersTableName/);
    expect(check).not.toHaveBeenCalled();
  });

  it('fails readiness when DynamoDB is unreachable', async () => {
    const timeout = Object.assign(
      new Error('connect ETIMEDOUT 10.0.0.8:443'),
      { code: 'ETIMEDOUT' },
    );
    const check = jest.fn().mockRejectedValue(timeout);
    const runtime = new OrdersRuntime(buildConfig(), { check } as never);

    const rejection = await runtime.assertReady().then(
      () => null,
      (error: unknown) => error,
    );

    expect(rejection).toBeInstanceOf(StorageReadinessError);
    expect((rejection as StorageReadinessError).kind).toBe('CONNECTIVITY');
    expect(rejection).not.toBeInstanceOf(RuntimeConfigurationError);
  });

  it('does not expose credentials in readiness failures', async () => {
    const secret = 'super-secret-material-123';
    const token = 'session-token-xyz';
    const raw = new Error(
      `request failed with secretAccessKey=${secret} sessionToken=${token}`,
    );
    raw.name = 'CredentialsProviderError';
    const check = jest.fn().mockRejectedValue(raw);
    const runtime = new OrdersRuntime(buildConfig(), { check } as never);

    const rejection = await runtime.assertReady().then(
      () => null,
      (error: unknown) => error,
    );

    expect(rejection).toBeInstanceOf(StorageReadinessError);
    const publicError = rejection as StorageReadinessError;
    expect(publicError.message).not.toContain(secret);
    expect(publicError.message).not.toContain(token);
    expect(JSON.stringify(publicError)).not.toContain(secret);
    expect(JSON.stringify(publicError)).not.toContain(token);
    expect((publicError as { cause?: unknown }).cause).toBeUndefined();
  });
});

// === ARCHIVO: api/src/acceptance/f2.test.ts ===
import { CreateOrderInput } from '../domain/orders/create-order-input.model';
import {
  DynamoDbOrderCreator,
  OrderConflictError,
  OrderValidationError,
} from '../infrastructure/dynamodb/dynamodb-order-creator';

function buildInput(overrides: Record<string, unknown> = {}): CreateOrderInput {
  return {
    customerName: 'Ada Lovelace',
    items: [
      { productId: 'product-1', quantity: 2, unitPrice: 10.5 },
      { productId: 'product-2', quantity: 1, unitPrice: 4.25 },
    ],
    ...overrides,
  } as CreateOrderInput;
}

describe('DynamoDbOrderCreator', () => {
  it('persists a valid order with a conditional put', async () => {
    const send = jest.fn().mockResolvedValue({});
    const creator = new DynamoDbOrderCreator(
      { send } as never,
      'orders-table',
    );

    const order = await creator.create(buildInput());

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0] as {
      input: {
        TableName: string;
        ConditionExpression: string;
        Item: Record<string, unknown>;
      };
    };
    expect(command.input.TableName).toBe('orders-table');
    expect(command.input.ConditionExpression).toContain(
      'attribute_not_exists(orderId)',
    );
    expect(command.input.Item.orderId).toBe(order.orderId);
    expect(command.input.Item.status).toBe('PENDING');
    expect(order.orderId).toEqual(expect.any(String));
    expect(order.status).toBe('PENDING');
    expect(order.total).toBe(25.25);
    expect(order.items).toHaveLength(2);
    expect(order.createdAt).toEqual(expect.any(String));
    expect(order.updatedAt).toBe(order.createdAt);
  });

  it('rejects an invalid order before writing', async () => {
    const send = jest.fn();
    const creator = new DynamoDbOrderCreator(
      { send } as never,
      'orders-table',
    );
    const invalid = buildInput({
      items: [{ productId: 'product-1', quantity: 0, unitPrice: 10 }],
    });

    await expect(creator.create(invalid)).rejects.toBeInstanceOf(
      OrderValidationError,
    );
    expect(send).not.toHaveBeenCalled();
  });

  it('does not overwrite an existing order', async () => {
    const conditional = new Error('The conditional request failed');
    conditional.name = 'ConditionalCheckFailedException';
    const send = jest.fn().mockRejectedValue(conditional);
    const creator = new DynamoDbOrderCreator(
      { send } as never,
      'orders-table',
    );

    await expect(creator.create(buildInput())).rejects.toBeInstanceOf(
      OrderConflictError,
    );
    expect(send).toHaveBeenCalledTimes(1);
  });
});

// === ARCHIVO: api/src/acceptance/f3.test.ts ===
import {
  DynamoDbClientLike,
  DynamoDbOrderReader,
  OrderStorageError,
} from '../infrastructure/dynamodb/dynamodb-order-reader';

interface ScanCommandShape {
  input: {
    TableName?: string;
    ExclusiveStartKey?: Record<string, unknown>;
  };
}

function fakeClient(send: jest.Mock): DynamoDbClientLike {
  return {
    send: (command: unknown): Promise<unknown> => send(command) as Promise<unknown>,
  };
}

function storedOrder(orderId: string, customerName: string): Record<string, unknown> {
  return {
    orderId,
    customerName,
    items: [
      {
        productId: 'product-1',
        quantity: 2,
        unitPrice: 12.5,
      },
    ],
    status: 'PENDING',
    total: 25,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
  };
}

describe('DynamoDbOrderReader', () => {
  it('reads and maps every page of orders', async () => {
    const continuationToken = { orderId: 'order-1' };
    const send = jest
      .fn()
      .mockResolvedValueOnce({
        Items: [storedOrder('order-1', 'Ada Lovelace')],
        LastEvaluatedKey: continuationToken,
      })
      .mockResolvedValueOnce({
        Items: [storedOrder('order-2', 'Grace Hopper')],
      });
    const reader = new DynamoDbOrderReader(fakeClient(send), 'orders-table');

    const orders = await reader.list();

    expect(orders.map((order) => order.orderId)).toEqual(['order-1', 'order-2']);
    expect(orders.map((order) => order.customerName)).toEqual([
      'Ada Lovelace',
      'Grace Hopper',
    ]);
    expect(send).toHaveBeenCalledTimes(2);

    const firstCommand = send.mock.calls[0][0] as ScanCommandShape;
    const secondCommand = send.mock.calls[1][0] as ScanCommandShape;
    expect(firstCommand.input.TableName).toBe('orders-table');
    expect(firstCommand.input.ExclusiveStartKey).toBeUndefined();
    expect(secondCommand.input.TableName).toBe('orders-table');
    expect(secondCommand.input.ExclusiveStartKey).toEqual(continuationToken);
  });

  it('returns an empty collection when no orders exist', async () => {
    const send = jest.fn().mockResolvedValue({ Items: [] });
    const reader = new DynamoDbOrderReader(fakeClient(send), 'orders-table');

    await expect(reader.list()).resolves.toEqual([]);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('maps a DynamoDB read failure to a storage error', async () => {
    const send = jest
      .fn()
      .mockResolvedValueOnce({
        Items: [storedOrder('order-1', 'Ada Lovelace')],
        LastEvaluatedKey: { orderId: 'order-1' },
      })
      .mockRejectedValueOnce(
        Object.assign(new Error('DynamoDB no disponible'), {
          name: 'InternalServerError',
        }),
      );
    const reader = new DynamoDbOrderReader(fakeClient(send), 'orders-table');

    await expect(reader.list()).rejects.toBeInstanceOf(OrderStorageError);
    expect(send).toHaveBeenCalledTimes(2);
  });
});

// === ARCHIVO: api/src/domain/orders/order-item-input.model.ts ===
import { OrderItem } from './order.model';

/**
 * Datos de entrada de una línea de pedido. El modelo se mantiene libre de
 * dependencias de transporte para poder reutilizarse en HTTP y en aplicación.
 */
export interface OrderItemInputData {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export class OrderItemInput implements OrderItemInputData {
  public productId: string;
  public quantity: number;
  public unitPrice: number;

  constructor(data: OrderItemInputData);
  constructor(productId: string, quantity: number, unitPrice: number);
  constructor(
    dataOrProductId: OrderItemInputData | string,
    quantity?: number,
    unitPrice?: number,
  ) {
    if (typeof dataOrProductId === 'string') {
      this.productId = dataOrProductId;
      this.quantity = quantity ?? 0;
      this.unitPrice = unitPrice ?? 0;
      return;
    }

    this.productId = dataOrProductId.productId;
    this.quantity = dataOrProductId.quantity;
    this.unitPrice = dataOrProductId.unitPrice;
  }
}

export function isOrderItemInput(value: unknown): value is OrderItemInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const quantity = candidate.quantity;
  const unitPrice = candidate.unitPrice;

  return (
    typeof candidate.productId === 'string' &&
    candidate.productId.trim().length > 0 &&
    typeof quantity === 'number' &&
    Number.isInteger(quantity) &&
    quantity > 0 &&
    typeof unitPrice === 'number' &&
    Number.isFinite(unitPrice) &&
    unitPrice >= 0
  );
}

export function toOrderItem(input: OrderItemInput): OrderItem {
  return new OrderItem({
    productId: input.productId.trim(),
    quantity: input.quantity,
    unitPrice: input.unitPrice,
  });
}

// === ARCHIVO: api/src/domain/orders/create-order-input.model.ts ===
import {
  OrderItemInput,
  isOrderItemInput,
} from './order-item-input.model';

/**
 * Contrato de entrada para registrar una orden. Los identificadores, las
 * fechas y el estado inicial los asigna el caso de uso, nunca el cliente.
 */
export interface CreateOrderInputData {
  customerName: string;
  items: OrderItemInput[];
}

export class CreateOrderInput implements CreateOrderInputData {
  public customerName: string;
  public items: OrderItemInput[];

  constructor(data: CreateOrderInputData);
  constructor(customerName: string, items?: OrderItemInput[]);
  constructor(
    dataOrCustomerName: CreateOrderInputData | string,
    items: OrderItemInput[] = [],
  ) {
    if (typeof dataOrCustomerName === 'string') {
      this.customerName = dataOrCustomerName;
      this.items = [...items];
      return;
    }

    this.customerName = dataOrCustomerName.customerName;
    this.items = [...dataOrCustomerName.items];
  }
}

export function isCreateOrderInput(value: unknown): value is CreateOrderInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.customerName === 'string' &&
    candidate.customerName.trim().length > 0 &&
    Array.isArray(candidate.items) &&
    candidate.items.length > 0 &&
    candidate.items.every((item) => isOrderItemInput(item))
  );
}

// === ARCHIVO: api/src/domain/orders/update-order-input.model.ts ===
import { isOrderStatus } from './order.model';
import type { OrderStatus } from './order.model';
import {
  OrderItemInput,
  isOrderItemInput,
} from './order-item-input.model';

/**
 * Cambios permitidos sobre una orden existente. Todas las propiedades son
 * opcionales para representar actualizaciones parciales sin crear un pedido.
 */
export interface UpdateOrderInputData {
  customerName?: string;
  items?: OrderItemInput[];
  status?: OrderStatus;
}

export class UpdateOrderInput implements UpdateOrderInputData {
  public customerName?: string;
  public items?: OrderItemInput[];
  public status?: OrderStatus;

  constructor(data: UpdateOrderInputData = {}) {
    if (data.customerName !== undefined) {
      this.customerName = data.customerName;
    }
    if (data.items !== undefined) {
      this.items = [...data.items];
    }
    if (data.status !== undefined) {
      this.status = data.status;
    }
  }
}

export function hasOrderUpdates(input: UpdateOrderInput): boolean {
  return (
    input.customerName !== undefined ||
    input.items !== undefined ||
    input.status !== undefined
  );
}

export function isUpdateOrderInput(value: unknown): value is UpdateOrderInput {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (Object.keys(candidate).length === 0) {
    return false;
  }

  if (
    candidate.customerName !== undefined &&
    (typeof candidate.customerName !== 'string' ||
      candidate.customerName.trim().length === 0)
  ) {
    return false;
  }

  if (
    candidate.items !== undefined &&
    (!Array.isArray(candidate.items) ||
      candidate.items.length === 0 ||
      !candidate.items.every((item) => isOrderItemInput(item)))
  ) {
    return false;
  }

  return (
    candidate.status === undefined || isOrderStatus(candidate.status)
  );
}

// === ARCHIVO: api/src/domain/orders/delete-order-result.model.ts ===
export interface DeleteOrderResultData {
  orderId: string;
  deleted: boolean;
}

/**
 * Resultado público de una operación de eliminación de pedidos.
 *
 * Se expone como clase para que los adaptadores puedan construirlo tanto desde
 * un identificador como desde un objeto literal, manteniendo la misma forma que
 * el contrato HTTP y sin acoplar el dominio al transporte.
 */
export class DeleteOrderResult implements DeleteOrderResultData {
  public orderId: string;
  public deleted: boolean;

  constructor(data: DeleteOrderResultData);
  constructor(orderId: string, deleted: boolean);
  constructor(dataOrOrderId: DeleteOrderResultData | string, deleted?: boolean) {
    const data: DeleteOrderResultData =
      typeof dataOrOrderId === 'string'
        ? { orderId: dataOrOrderId, deleted: deleted ?? false }
        : dataOrOrderId;

    if (!data || typeof data.orderId !== 'string' || data.orderId.trim().length === 0) {
      throw new TypeError('El resultado de eliminación requiere un orderId válido');
    }
    if (typeof data.deleted !== 'boolean') {
      throw new TypeError('El resultado de eliminación requiere el indicador deleted');
    }

    this.orderId = data.orderId.trim();
    this.deleted = data.deleted;
  }

  /** Confirma que el pedido fue eliminado por la operación ejecutada. */
  static success(orderId: string): DeleteOrderResult {
    return new DeleteOrderResult(orderId, true);
  }

  /** Representa una eliminación que no confirmó cambios sobre el pedido. */
  static notDeleted(orderId: string): DeleteOrderResult {
    return new DeleteOrderResult(orderId, false);
  }

  get wasDeleted(): boolean {
    return this.deleted;
  }

  toJSON(): DeleteOrderResultData {
    return {
      orderId: this.orderId,
      deleted: this.deleted,
    };
  }
}

/**
 * Fábrica funcional equivalente al constructor para los casos en los que el
 * adaptador solo dispone de los dos datos del contrato.
 */
export function createDeleteOrderResult(
  orderId: string,
  deleted: boolean,
): DeleteOrderResult {
  return new DeleteOrderResult(orderId, deleted);
}

// === ARCHIVO: api/src/domain/orders/order-record.ts ===
import {
  Order,
  OrderItem,
  isOrderStatus,
  normalizeMoney,
  OrderStatus,
} from './order.model';
import { OrderItemInput } from './order-item-input.model';

/** Forma de cada ítem tal como se almacena en el atributo items de DynamoDB. */
export interface OrderItemRecord {
  productId: string;
  quantity: number;
  unitPrice: number;
}

/**
 * Representación persistida del pedido. La clave de partición es orderId y el
 * resto de atributos se guarda con los mismos nombres que expone el contrato
 * público para que el mapeo sea reversible y auditable.
 */
export interface OrderRecord {
  orderId: string;
  customerName: string;
  items: OrderItemRecord[];
  status: OrderStatus;
  total: number;
  createdAt: string;
  updatedAt: string;
}

/** Alias explícito para los adaptadores que nombran el registro por su origen. */
export type DynamoDbOrderRecord = OrderRecord;

function toOrderItemRecord(item: OrderItem | OrderItemInput): OrderItemRecord {
  if (!item || typeof item.productId !== 'string' || item.productId.trim().length === 0) {
    throw new TypeError('El ítem persistido requiere un productId válido');
  }
  if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
    throw new RangeError('La cantidad persistida debe ser un entero positivo');
  }
  if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
    throw new RangeError('El precio unitario persistido debe ser válido');
  }

  return {
    productId: item.productId.trim(),
    quantity: item.quantity,
    unitPrice: normalizeMoney(item.unitPrice),
  };
}

/** Convierte el agregado de dominio en el registro que se escribe en la tabla. */
export function toOrderRecord(order: Order): OrderRecord {
  if (!order || typeof order.orderId !== 'string' || order.orderId.trim().length === 0) {
    throw new TypeError('La orden debe tener un orderId para poder persistirse');
  }
  if (typeof order.customerName !== 'string' || order.customerName.trim().length === 0) {
    throw new TypeError('La orden debe tener un cliente para poder persistirse');
  }
  if (!isOrderStatus(order.status)) {
    throw new TypeError('La orden debe tener un estado válido para persistirse');
  }
  if (!Array.isArray(order.items)) {
    throw new TypeError('La orden debe contener una colección de ítems');
  }

  return {
    orderId: order.orderId.trim(),
    customerName: order.customerName.trim(),
    items: order.items.map((item) => toOrderItemRecord(item)),
    status: order.status,
    total: normalizeMoney(order.total),
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

/** Reconstruye el agregado de dominio a partir del registro leído. */
export function fromOrderRecord(record: OrderRecord): Order {
  if (!isOrderRecord(record)) {
    throw new TypeError('El registro de DynamoDB no tiene la forma de una orden');
  }

  return new Order({
    orderId: record.orderId,
    customerName: record.customerName,
    items: record.items.map((item) => new OrderItem(toOrderItemRecord(item))),
    status: record.status,
    total: normalizeMoney(record.total),
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  });
}

function isOrderItemRecord(value: unknown): value is OrderItemRecord {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.productId === 'string' &&
    record.productId.trim().length > 0 &&
    typeof record.quantity === 'number' &&
    Number.isInteger(record.quantity) &&
    record.quantity > 0 &&
    typeof record.unitPrice === 'number' &&
    Number.isFinite(record.unitPrice) &&
    record.unitPrice >= 0
  );
}

/**
 * Guardián estructural usado por lectores y mappers para rechazar registros
 * incompletos antes de convertirlos en objetos de dominio.
 */
export function isOrderRecord(value: unknown): value is OrderRecord {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const record = value as Record<string, unknown>;
  return (
    typeof record.orderId === 'string' &&
    record.orderId.trim().length > 0 &&
    typeof record.customerName === 'string' &&
    record.customerName.trim().length > 0 &&
    Array.isArray(record.items) &&
    record.items.every((item) => isOrderItemRecord(item)) &&
    isOrderStatus(record.status) &&
    typeof record.total === 'number' &&
    Number.isFinite(record.total) &&
    typeof record.createdAt === 'string' &&
    record.createdAt.length > 0 &&
    typeof record.updatedAt === 'string' &&
    record.updatedAt.length > 0
  );
}

export const mapOrderToRecord = toOrderRecord;
export const mapRecordToOrder = fromOrderRecord;

// === ARCHIVO: api/src/domain/orders/orders.errors.ts ===
/** Códigos estables para traducir los errores de dominio a respuestas HTTP. */
export const ORDER_ERROR_CODES = [
  'ORDER_VALIDATION_ERROR',
  'ORDER_NOT_FOUND',
  'ORDER_CONFLICT',
  'ORDER_STORAGE_ERROR',
  'ORDER_INTERNAL_ERROR',
] as const;

export type OrderErrorCode = (typeof ORDER_ERROR_CODES)[number];

export interface OrderErrorOptions {
  readonly cause?: unknown;
  readonly details?: unknown;
  readonly issues?: readonly string[];
}

export interface OrderErrorPayload {
  readonly code: OrderErrorCode;
  readonly message: string;
  readonly details?: unknown;
}

/**
 * Base de los errores de negocio. Conserva el código, el estado HTTP sugerido y
 * los detalles serializables para que el filtro HTTP no dependa de mensajes.
 */
export class OrderDomainError extends Error {
  readonly code: OrderErrorCode;
  readonly httpStatus: number;
  readonly details?: unknown;
  readonly issues: readonly string[];
  readonly cause?: unknown;

  constructor(
    code: OrderErrorCode,
    message: string,
    httpStatus: number,
    options: OrderErrorOptions = {},
  ) {
    super(message);
    this.name = new.target.name;
    this.code = code;
    this.httpStatus = httpStatus;
    this.details = options.details;
    this.issues = options.issues ? [...options.issues] : [];
    this.cause = options.cause;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/** Error de entrada: se traduce a 400 y conserva la lista de validaciones. */
export class OrderValidationError extends OrderDomainError {
  constructor(issuesOrMessage: readonly string[] | string, message?: string) {
    const issues = Array.isArray(issuesOrMessage) ? [...issuesOrMessage] : [];
    const resolvedMessage =
      typeof issuesOrMessage === 'string'
        ? issuesOrMessage
        : (message ??
          (issues.length > 0 ? issues.join('; ') : 'La orden no supera las validaciones'));

    super('ORDER_VALIDATION_ERROR', resolvedMessage, 400, { issues });
  }
}

/** Error de ausencia: se traduce a 404 para el identificador consultado. */
export class OrderNotFoundError extends OrderDomainError {
  readonly orderId: string;

  constructor(orderId: string, message?: string) {
    super(
      'ORDER_NOT_FOUND',
      message ?? `No existe una orden con el identificador ${orderId}`,
      404,
      { details: { orderId } },
    );
    this.orderId = orderId;
  }
}

/** Error de conflicto: se traduce a 409 cuando la orden ya existe. */
export class OrderConflictError extends OrderDomainError {
  readonly orderId: string;

  constructor(orderId: string, message?: string) {
    super(
      'ORDER_CONFLICT',
      message ?? `Ya existe una orden con el identificador ${orderId}`,
      409,
      { details: { orderId } },
    );
    this.orderId = orderId;
  }
}

/** Error de almacenamiento: se traduce a 503 sin exponer credenciales. */
export class OrderStorageError extends OrderDomainError {
  constructor(message = 'El almacenamiento de órdenes no está disponible', options: OrderErrorOptions = {}) {
    super('ORDER_STORAGE_ERROR', message, 503, options);
  }
}

/** Error no clasificado del dominio: se traduce a 500. */
export class OrderInternalError extends OrderDomainError {
  constructor(message = 'No fue posible completar la operación de órdenes', options: OrderErrorOptions = {}) {
    super('ORDER_INTERNAL_ERROR', message, 500, options);
  }
}

export function isOrderDomainError(value: unknown): value is OrderDomainError {
  return value instanceof OrderDomainError;
}

export function isOrderNotFoundError(value: unknown): value is OrderNotFoundError {
  return value instanceof OrderNotFoundError;
}

/**
 * Resuelve el estado HTTP de errores propios y de adaptadores que aún usan
 * errores con nombre de infraestructura, sin acoplar el dominio al SDK.
 */
export function resolveOrderErrorHttpStatus(error: unknown): number {
  if (isOrderDomainError(error)) {
    return error.httpStatus;
  }

  const name = error instanceof Error ? error.name : undefined;
  if (name === 'OrderValidationError' || name === 'RuntimeConfigValidationError') {
    return name === 'OrderValidationError' ? 400 : 503;
  }
  if (name === 'OrderNotFoundError') {
    return 404;
  }
  if (name === 'OrderConflictError' || name === 'ConditionalCheckFailedException') {
    return 409;
  }
  if (
    name === 'OrderStorageError' ||
    name === 'RuntimeConfigurationError' ||
    name === 'StorageReadinessError'
  ) {
    return 503;
  }
  return 500;
}

/** Construye una respuesta segura; los errores desconocidos no filtran detalle. */
export function toOrderErrorPayload(error: unknown): OrderErrorPayload {
  if (isOrderDomainError(error)) {
    return {
      code: error.code,
      message: error.message,
      details: error.details ?? (error.issues.length > 0 ? error.issues : undefined),
    };
  }

  return {
    code: 'ORDER_INTERNAL_ERROR',
    message: 'No fue posible completar la operación de órdenes',
  };
}

// === ARCHIVO: api/src/infrastructure/dynamodb/order.mapper.ts ===
import type { OrderRecord } from '../../domain/orders/order-record';
import {
  calculateOrderTotal,
  isOrderStatus,
  normalizeMoney,
  Order,
  OrderItem,
  OrderItemData,
  OrderStatus,
} from '../../domain/orders/order.model';

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }
  return value as UnknownRecord;
}

function optionalText(value: unknown): string | undefined {
  if (value instanceof Date && Number.isFinite(value.getTime())) {
    return value.toISOString();
  }
  if (typeof value !== 'string') {
    return undefined;
  }
  return value.trim().length > 0 ? value : undefined;
}

function requiredText(value: unknown, field: string): string {
  const text = optionalText(value);
  if (text === undefined) {
    throw new TypeError(`El registro de órdenes requiere un campo ${field} válido`);
  }
  return text;
}

function requiredStatus(value: unknown): OrderStatus {
  if (!isOrderStatus(value)) {
    throw new TypeError('El registro de órdenes contiene un estado no soportado');
  }
  return value;
}

function requiredQuantity(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value <= 0) {
    throw new TypeError(`El campo ${field} debe ser un entero positivo`);
  }
  return value;
}

function requiredUnitPrice(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new TypeError(`El campo ${field} debe ser un importe válido`);
  }
  return normalizeMoney(value);
}

function resolveTotal(value: unknown, items: OrderItem[]): number {
  if (value === undefined || value === null) {
    return calculateOrderTotal(items);
  }
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new TypeError('El total persistido de la orden no es válido');
  }
  return normalizeMoney(value);
}

export function toOrderItemData(item: OrderItem): OrderItemData {
  return {
    productId: requiredText(item.productId, 'productId'),
    quantity: requiredQuantity(item.quantity, 'quantity'),
    unitPrice: requiredUnitPrice(item.unitPrice, 'unitPrice'),
  };
}

export function toOrderItem(value: unknown, index: number): OrderItem {
  const source = asRecord(value);
  if (!source) {
    throw new TypeError(`El ítem persistido en la posición ${index} no es válido`);
  }

  return new OrderItem(
    requiredText(source.productId, `items[${index}].productId`),
    requiredQuantity(source.quantity, `items[${index}].quantity`),
    requiredUnitPrice(source.unitPrice, `items[${index}].unitPrice`),
  );
}

export function orderToRecord(order: Order): OrderRecord {
  if (!order || !Array.isArray(order.items)) {
    throw new TypeError('La orden de dominio no contiene una colección de ítems válida');
  }

  const items = order.items.map((item) => toOrderItemData(item));
  const record = {
    orderId: requiredText(order.orderId, 'orderId'),
    customerName: requiredText(order.customerName, 'customerName'),
    items,
    status: requiredStatus(order.status),
    total: resolveTotal(order.total, order.items),
    createdAt: requiredText(order.createdAt, 'createdAt'),
    updatedAt: requiredText(order.updatedAt, 'updatedAt'),
  };

  return record as unknown as OrderRecord;
}

export function recordToOrder(record: OrderRecord): Order {
  const source = asRecord(record);
  if (!source) {
    throw new TypeError('El registro persistido de la orden no es válido');
  }
  if (!Array.isArray(source.items)) {
    throw new TypeError('El registro persistido no contiene una colección de ítems');
  }

  const items = source.items.map((item, index) => toOrderItem(item, index));
  const createdAt = requiredText(source.createdAt, 'createdAt');
  const updatedAt = optionalText(source.updatedAt) ?? createdAt;

  return new Order({
    orderId: requiredText(source.orderId, 'orderId'),
    customerName: requiredText(source.customerName, 'customerName'),
    items,
    status: requiredStatus(source.status),
    total: resolveTotal(source.total, items),
    createdAt,
    updatedAt,
  });
}

export const toOrder = recordToOrder;
export const toOrderRecord = orderToRecord;
export const mapOrderToRecord = orderToRecord;
export const mapRecordToOrder = recordToOrder;
export const toDomain = recordToOrder;
export const toPersistence = orderToRecord;

export class OrderMapper {
  static toOrder(record: OrderRecord): Order {
    return recordToOrder(record);
  }

  static toRecord(order: Order): OrderRecord {
    return orderToRecord(order);
  }

  static toDomain(record: OrderRecord): Order {
    return recordToOrder(record);
  }

  static toPersistence(order: Order): OrderRecord {
    return orderToRecord(order);
  }

  toOrder(record: OrderRecord): Order {
    return recordToOrder(record);
  }

  toRecord(order: Order): OrderRecord {
    return orderToRecord(order);
  }

  toDomain(record: OrderRecord): Order {
    return recordToOrder(record);
  }

  toPersistence(order: Order): OrderRecord {
    return orderToRecord(order);
  }
}

export default OrderMapper;

// === ARCHIVO: api/src/application/ports/order-creator.port.ts ===
import { CreateOrderInput } from '../../domain/orders/create-order-input.model';
import { Order } from '../../domain/orders/order.model';

/**
 * Token de inyección del puerto de creación. La capa de aplicación publica el
 * contrato y los adaptadores se registran contra este símbolo, sin exponer
 * detalles de DynamoDB a los casos de uso ni a los controladores.
 */
export const ORDER_CREATOR_PORT = Symbol.for(
  'orders.application.ports.OrderCreatorPort',
);

export const ORDER_CREATOR_PORT_TOKEN = ORDER_CREATOR_PORT;
export const ORDER_CREATOR_TOKEN = ORDER_CREATOR_PORT;
export const ORDER_CREATOR = ORDER_CREATOR_PORT;
export const CREATE_ORDER_PORT = ORDER_CREATOR_PORT;
export const ORDER_CREATOR_REPOSITORY = ORDER_CREATOR_PORT;

/**
 * Puerto de salida para persistir nuevas órdenes. La implementación debe
 * generar la identidad y las marcas temporales, calcular el total, rechazar
 * duplicados y devolver la orden completa que quedó almacenada.
 */
export interface OrderCreatorPort {
  create(input: CreateOrderInput): Promise<Order>;
}

export type OrderCreator = OrderCreatorPort;
export type OrderCreatorUseCase = OrderCreatorPort;
export type OrderCreatorToken = typeof ORDER_CREATOR_PORT;

// === ARCHIVO: api/src/application/ports/order-reader.port.ts ===
import { Order } from '../../domain/orders/order.model';

/**
 * Token de inyección del puerto de lectura. Permite sustituir el adaptador de
 * persistencia sin modificar los consumidores de la capa de aplicación.
 */
export const ORDER_READER_PORT = Symbol.for(
  'orders.application.ports.OrderReaderPort',
);

export const ORDER_READER_PORT_TOKEN = ORDER_READER_PORT;
export const ORDER_READER_TOKEN = ORDER_READER_PORT;
export const ORDER_READER = ORDER_READER_PORT;
export const LIST_ORDERS_PORT = ORDER_READER_PORT;
export const ORDER_READER_REPOSITORY = ORDER_READER_PORT;

/**
 * Puerto de salida para consultar el catálogo de órdenes. Una colección sin
 * elementos se representa con un arreglo vacío; los fallos del almacenamiento
 * deben propagarse para que la capa de interfaz los traduzca correctamente.
 */
export interface OrderReaderPort {
  list(): Promise<Order[]>;
}

export type OrderReader = OrderReaderPort;
export type OrderReaderUseCase = OrderReaderPort;
export type OrderReaderToken = typeof ORDER_READER_PORT;

// === ARCHIVO: api/src/application/ports/order-updater.port.ts ===
import { Order } from '../../domain/orders/order.model';
import { UpdateOrderInput } from '../../domain/orders/update-order-input.model';

/**
 * Token de inyección del puerto de actualización.
 *
 * Se utiliza un Symbol para desacoplar los consumidores de aplicación de la
 * implementación concreta y evitar colisiones con otros proveedores del módulo.
 */
export const ORDER_UPDATER_PORT = Symbol('ORDER_UPDATER_PORT');

/**
 * Puerto de salida que define la actualización de órdenes.
 *
 * La aplicación depende únicamente de este contrato; el adaptador de
 * persistencia decide cómo aplicar los cambios y cómo traducir una orden
 * inexistente o un fallo de almacenamiento a los errores de dominio.
 */
export interface OrderUpdaterPort {
  /**
   * Actualiza una orden existente sin crearla implícitamente.
   *
   * @param orderId Identificador de la orden que se desea actualizar.
   * @param input Cambios parciales validados por la capa de aplicación.
   * @returns La representación persistida y actualizada de la orden.
   */
  update(orderId: string, input: UpdateOrderInput): Promise<Order>;
}

// === ARCHIVO: api/src/application/ports/order-remover.port.ts ===
import { DeleteOrderResult } from '../../domain/orders/delete-order-result.model';

/**
 * Resultado que la capa de aplicación puede entregar al adaptador de entrada
 * una vez que el almacenamiento confirmó la eliminación de la orden.
 */
export type OrderRemovalResult = Readonly<DeleteOrderResult>;

/**
 * Token de inyección del puerto de eliminación.
 *
 * Permite sustituir el adaptador de DynamoDB por una implementación en memoria
 * durante las pruebas sin modificar los casos de uso que lo consumen.
 */
export const ORDER_REMOVER_PORT = Symbol('ORDER_REMOVER_PORT');

/**
 * Puerto de salida para eliminar órdenes existentes.
 *
 * El contrato no expone detalles del motor de persistencia. Una orden ausente
 * debe comunicarse como un error de dominio; una operación completada sin
 * errores equivale a una eliminación confirmada.
 */
export interface OrderRemoverPort {
  /**
   * Elimina la orden indicada sin realizar una escritura alternativa.
   *
   * @param orderId Identificador de la orden que debe existir en el almacenamiento.
   */
  remove(orderId: string): Promise<void>;
}

// === ARCHIVO: api/src/application/ports/storage-health.port.ts ===
/**
 * Token de inyección de la sonda de salud del almacenamiento.
 *
 * Mantiene separado el mecanismo de comprobación de las dependencias que
 * necesitan conocer si el servicio de persistencia está disponible.
 */
export const STORAGE_HEALTH_PORT = Symbol('STORAGE_HEALTH_PORT');

/**
 * Puerto de salida para comprobar la disponibilidad del almacenamiento.
 *
 * El resultado es deliberadamente desconocido para la aplicación: cada
 * adaptador puede devolver la respuesta técnica de su cliente, mientras el
 * componente de runtime interpreta esa respuesta sin acoplarse al proveedor.
 */
export interface StorageHealthPort {
  /**
   * Ejecuta una comprobación ligera y de solo lectura.
   *
   * La implementación debe resolver cuando el almacenamiento responde y
   * rechazar con el error original cuando detecta un fallo de acceso,
   * conectividad o configuración. No debe exponer credenciales en el resultado.
   */
  check(): Promise<unknown>;
}

// === ARCHIVO: api/src/application/runtime/runtime-status.model.ts ===
export type RuntimeReadinessStatus = 'READY' | 'NOT_READY';

export type RuntimeCheckStatus = 'UP' | 'DOWN';

/**
 * Resultado individual de una comprobación de dependencias. El detalle debe
 * describir el estado sin incluir credenciales, tokens ni configuración sensible.
 */
export interface RuntimeCheck {
  name: string;
  status: RuntimeCheckStatus;
  detail?: string;
}

/**
 * Fotografía del estado de ejecución que expone la API en el endpoint de salud.
 */
export interface RuntimeStatus {
  status: RuntimeReadinessStatus;
  checks: RuntimeCheck[];
  timestamp: string;
}

/**
 * Construye un estado coherente a partir de las comprobaciones ejecutadas.
 * Basta con que una dependencia esté caída para que el servicio no esté listo.
 */
export function createRuntimeStatus(
  checks: RuntimeCheck[],
  timestamp: string = new Date().toISOString(),
): RuntimeStatus {
  const snapshot = checks.map((check) => ({ ...check }));
  const ready = snapshot.every((check) => check.status === 'UP');

  return {
    status: ready ? 'READY' : 'NOT_READY',
    checks: snapshot,
    timestamp,
  };
}

export function isRuntimeReady(runtimeStatus: RuntimeStatus): boolean {
  return runtimeStatus.status === 'READY';
}

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamodb-orders.repository.ts ===
import { Inject, Injectable, Optional } from '@nestjs/common';

import { ORDERS_TABLE_NAME } from '../../config/orders-table-name.provider';
import { DeleteOrderResult } from '../../domain/orders/delete-order-result.model';
import {
  Order,
  OrderData,
  OrderItem,
} from '../../domain/orders/order.model';
import { OrderRecord } from '../../domain/orders/order-record';
import {
  OrderConflictError,
  OrderNotFoundError,
} from '../../domain/orders/orders.errors';
import { UpdateOrderInput } from '../../domain/orders/update-order-input.model';
import { RuntimeCheck } from '../../application/runtime/runtime-status.model';
import { DYNAMODB_DOCUMENT_CLIENT } from './dynamodb-client.provider';
import { DynamoDbClientLike, DynamoDbOrderReader } from './dynamodb-order-reader';
import { OrderMapper } from './order.mapper';
import { DynamoDbOrderRemover } from './dynamodb-order-remover';
import { DynamoDbOrderUpdater } from './dynamodb-order-updater';

export interface DynamoDbOrdersRepositoryOptions {
  tableName?: string;
  ordersTableName?: string;
}

const DEFAULT_ORDERS_TABLE_NAME = 'orders';

function resolveTableName(
  tableNameOrOptions?: string | DynamoDbOrdersRepositoryOptions,
): string {
  if (
    typeof tableNameOrOptions === 'string' &&
    tableNameOrOptions.trim().length > 0
  ) {
    return tableNameOrOptions.trim();
  }

  if (tableNameOrOptions && typeof tableNameOrOptions === 'object') {
    const configured =
      tableNameOrOptions.tableName ?? tableNameOrOptions.ordersTableName;
    if (typeof configured === 'string' && configured.trim().length > 0) {
      return configured.trim();
    }
  }

  const environmentTableName =
    process.env.ORDERS_TABLE_NAME ?? process.env.DYNAMODB_ORDERS_TABLE;
  if (
    typeof environmentTableName === 'string' &&
    environmentTableName.trim().length > 0
  ) {
    return environmentTableName.trim();
  }

  return DEFAULT_ORDERS_TABLE_NAME;
}

/**
 * Adaptador de persistencia que coordina las operaciones de DynamoDB.
 * Las escrituras de creación y las lecturas de listado viven en sus piezas
 * especializadas; este repositorio las consume y no las redefine.
 */
@Injectable()
export class DynamoDbOrdersRepository {
  private readonly tableName: string;
  private readonly reader: DynamoDbOrderReader;
  private readonly updater: DynamoDbOrderUpdater;
  private readonly remover: DynamoDbOrderRemover;
  private readonly orderMapper?: OrderMapper;

  constructor(
    @Inject(DYNAMODB_DOCUMENT_CLIENT) client: DynamoDbClientLike,
    @Inject(ORDERS_TABLE_NAME)
    tableNameOrOptions?: string | DynamoDbOrdersRepositoryOptions,
    @Optional() orderMapper?: OrderMapper,
  ) {
    this.tableName = resolveTableName(tableNameOrOptions);
    this.orderMapper = orderMapper;
    this.reader = new DynamoDbOrderReader(client, this.tableName);
    this.updater = new DynamoDbOrderUpdater(client, this.tableName);
    this.remover = new DynamoDbOrderRemover(client, this.tableName);
  }

  async getById(orderId: string): Promise<Order> {
    const id = this.requireOrderId(orderId);
    const orders = await this.reader.list();
    const order = orders.find((candidate) => candidate.orderId === id);

    if (!order) {
      throw new OrderNotFoundError(id);
    }

    return order;
  }

  async getOrder(orderId: string): Promise<Order> {
    return this.getById(orderId);
  }

  async findById(orderId: string): Promise<Order | undefined> {
    const id = this.requireOrderId(orderId);
    const orders = await this.reader.list();
    return orders.find((candidate) => candidate.orderId === id);
  }

  async exists(orderId: string): Promise<boolean> {
    const order = await this.findById(orderId);
    return order !== undefined;
  }

  async count(): Promise<number> {
    const orders = await this.reader.list();
    return orders.length;
  }

  async update(orderId: string, input: UpdateOrderInput): Promise<Order> {
    const id = this.requireOrderId(orderId);
    return this.updater.update(id, input);
  }

  async updateOrder(
    orderId: string,
    input: UpdateOrderInput,
  ): Promise<Order> {
    return this.update(orderId, input);
  }

  async remove(orderId: string): Promise<void> {
    const id = this.requireOrderId(orderId);
    await this.remover.remove(id);
  }

  async delete(orderId: string): Promise<DeleteOrderResult> {
    const id = this.requireOrderId(orderId);
    await this.remover.remove(id);
    return DeleteOrderResult.success(id);
  }

  async deleteOrder(orderId: string): Promise<DeleteOrderResult> {
    return this.delete(orderId);
  }

  /**
   * Comprobación de almacenamiento basada en una lectura real. El detalle
   * expone únicamente el tipo de fallo para no filtrar datos de configuración.
   */
  async checkStorage(): Promise<RuntimeCheck> {
    try {
      const orders = await this.reader.list();
      return {
        name: 'dynamodb',
        status: 'UP',
        detail:
          'Lectura de órdenes completada correctamente (' +
          orders.length +
          ' registros).',
      };
    } catch (error) {
      const failureName =
        error instanceof Error && error.name ? error.name : 'ErrorDesconocido';
      return {
        name: 'dynamodb',
        status: 'DOWN',
        detail:
          'No fue posible leer las órdenes desde DynamoDB (' +
          failureName +
          ').',
      };
    }
  }

  isOrderNotFoundError(error: unknown): error is OrderNotFoundError {
    return (
      error instanceof OrderNotFoundError ||
      (error instanceof Error && error.name === 'OrderNotFoundError')
    );
  }

  isOrderConflictError(error: unknown): error is OrderConflictError {
    return (
      error instanceof OrderConflictError ||
      (error instanceof Error && error.name === 'OrderConflictError')
    );
  }

  isOrderRecord(value: unknown): value is OrderRecord {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      return false;
    }
    const orderId = (value as { orderId?: unknown }).orderId;
    return typeof orderId === 'string' && orderId.trim().length > 0;
  }

  /**
   * Punto de extensión para reutilizar el mapeador del adaptador cuando está
   * disponible. Si no se inyecta, se construye el modelo con sus datos públicos.
   */
  mapRecord(record: OrderRecord): Order {
    const mapper = this.orderMapper as unknown as
      | {
          toOrder?: (value: OrderRecord) => Order;
          toDomain?: (value: OrderRecord) => Order;
          fromRecord?: (value: OrderRecord) => Order;
        }
      | undefined;

    if (mapper) {
      if (typeof mapper.toOrder === 'function') {
        return mapper.toOrder(record);
      }
      if (typeof mapper.toDomain === 'function') {
        return mapper.toDomain(record);
      }
      if (typeof mapper.fromRecord === 'function') {
        return mapper.fromRecord(record);
      }
    }

    const data = record as unknown as OrderData;
    return new Order({
      orderId: data.orderId,
      customerName: data.customerName,
      items: (data.items ?? []).map((item) => new OrderItem(item)),
      status: data.status,
      total: data.total,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }

  getTableName(): string {
    return this.tableName;
  }

  private requireOrderId(orderId: string): string {
    if (typeof orderId !== 'string' || orderId.trim().length === 0) {
      throw new OrderNotFoundError(String(orderId));
    }
    return orderId;
  }
}

export { DynamoDbOrdersRepository as OrdersRepository };
export { DynamoDbOrdersRepository as DynamoDbOrderRepository };
export default DynamoDbOrdersRepository;

// === ARCHIVO: api/src/infrastructure/dynamodb/dynamodb-storage-health.ts ===
import {
  DescribeTableCommand,
  DynamoDBClient,
  DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';

import { StorageHealthPort } from '../../application/ports/storage-health.port';
import { DynamoDbOrdersRepository } from './dynamodb-orders.repository';

/** Contrato mínimo del cliente documental que necesita la sonda. */
export interface DynamoDbClientLike {
  send(command: unknown): Promise<unknown>;
}

export interface DynamoDbStorageHealthOptions {
  tableName?: string;
  client?: DynamoDbClientLike;
  timeoutMs?: number;
}

export type StorageCheckStatus = 'UP' | 'DOWN';

/** Resultado compatible con RuntimeCheck: la sonda nunca lanza al runtime. */
export interface DynamoDbStorageHealthResult {
  name: string;
  status: StorageCheckStatus;
  detail: string;
  latencyMs: number;
}

type FailureKind = 'ACCESS' | 'CONNECTIVITY' | 'NOT_FOUND' | 'UNKNOWN';

const STORAGE_CHECK_NAME = 'dynamodb';
const DEFAULT_TIMEOUT_MS = 1500;
const MIN_TIMEOUT_MS = 100;
const MAX_TIMEOUT_MS = 10_000;

const ACCESS_ERROR_NAMES = new Set([
  'AccessDeniedException',
  'UnauthorizedException',
  'UnrecognizedClientException',
  'InvalidSignatureException',
  'MissingAuthenticationTokenException',
  'ExpiredTokenException',
  'CredentialsProviderError',
]);

const CONNECTIVITY_ERROR_NAMES = new Set([
  'StorageHealthTimeout',
  'TimeoutError',
  'RequestTimeout',
  'RequestTimeoutException',
  'NetworkingError',
  'ECONNREFUSED',
  'ECONNRESET',
  'ENOTFOUND',
  'EAI_AGAIN',
  'ETIMEDOUT',
  'EPIPE',
]);

/**
 * Adapta el puerto de salud del almacenamiento a una comprobación real de
 * DynamoDB mediante DescribeTable. El fallo se devuelve como estado DOWN en
 * lugar de propagarse, de modo que el runtime pueda componer el readiness.
 */
export class DynamoDbStorageHealth implements StorageHealthPort {
  readonly tableName: string;
  private readonly client?: DynamoDbClientLike;
  private readonly timeoutMs: number;
  private readonly configurationIssue?: string;

  constructor(
    ordersRepository: DynamoDbOrdersRepository,
    options: DynamoDbStorageHealthOptions = {},
  ) {
    this.tableName =
      normalizeText(options.tableName) ??
      resolveRepositoryTableName(ordersRepository) ??
      readEnvironment('ORDERS_TABLE_NAME') ??
      '';
    this.timeoutMs = normalizeTimeout(options.timeoutMs);

    const sharedClient =
      options.client ?? resolveRepositoryClient(ordersRepository);
    if (sharedClient) {
      this.client = sharedClient;
      return;
    }

    const region =
      readEnvironment('AWS_REGION') ?? readEnvironment('AWS_DEFAULT_REGION');
    if (!region) {
      this.configurationIssue =
        'AWS_REGION no está configurada para la sonda de DynamoDB.';
      return;
    }
    this.client = buildDedicatedClient(region);
  }

  async check(): Promise<DynamoDbStorageHealthResult> {
    const startedAt = Date.now();

    if (!this.tableName) {
      return downResult(
        'ORDERS_TABLE_NAME no está configurada para la sonda de DynamoDB.',
        startedAt,
      );
    }
    if (!this.client) {
      return downResult(
        this.configurationIssue ??
          'No hay un cliente de DynamoDB disponible para la sonda.',
        startedAt,
      );
    }

    try {
      const response = await sendWithTimeout(
        this.client,
        new DescribeTableCommand({ TableName: this.tableName }),
        this.timeoutMs,
      );
      return this.interpretDescription(response, startedAt);
    } catch (error) {
      return downResult(this.describeFailure(error), startedAt);
    }
  }

  private interpretDescription(
    response: unknown,
    startedAt: number,
  ): DynamoDbStorageHealthResult {
    const latencyMs = elapsedSince(startedAt);
    const table = extractTableDescription(response);

    if (!table) {
      return {
        name: STORAGE_CHECK_NAME,
        status: 'DOWN',
        detail: 'DynamoDB respondió sin describir la tabla configurada.',
        latencyMs,
      };
    }

    const tableStatus =
      typeof table.TableStatus === 'string' ? table.TableStatus : 'UNKNOWN';

    if (tableStatus !== 'ACTIVE') {
      return {
        name: STORAGE_CHECK_NAME,
        status: 'DOWN',
        detail: `La tabla "${this.tableName}" está en estado ${tableStatus}; todavía no acepta tráfico.`,
        latencyMs,
      };
    }

    return {
      name: STORAGE_CHECK_NAME,
      status: 'UP',
      detail: `La tabla "${this.tableName}" está activa y accesible en DynamoDB.`,
      latencyMs,
    };
  }

  private describeFailure(error: unknown): string {
    const failure = classifyFailure(error);
    switch (failure.kind) {
      case 'ACCESS':
        return 'DynamoDB rechazó la sonda por credenciales inválidas o falta de permisos para describir la tabla.';
      case 'CONNECTIVITY':
        return `No fue posible conectar con DynamoDB dentro de ${this.timeoutMs} ms; revisa red, endpoint y credenciales del entorno.`;
      case 'NOT_FOUND':
        return `La tabla "${this.tableName}" no existe en la región configurada.`;
      default:
        return failure.errorName
          ? `DynamoDB devolvió un error inesperado durante la sonda (${failure.errorName}).`
          : 'DynamoDB no respondió correctamente a la sonda de salud.';
    }
  }
}

function downResult(
  detail: string,
  startedAt: number,
): DynamoDbStorageHealthResult {
  return {
    name: STORAGE_CHECK_NAME,
    status: 'DOWN',
    detail,
    latencyMs: elapsedSince(startedAt),
  };
}

function elapsedSince(startedAt: number): number {
  return Math.max(0, Date.now() - startedAt);
}

function normalizeText(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

function readEnvironment(key: string): string | undefined {
  return normalizeText(process.env[key]);
}

function normalizeTimeout(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    return DEFAULT_TIMEOUT_MS;
  }
  return Math.min(MAX_TIMEOUT_MS, Math.max(MIN_TIMEOUT_MS, Math.round(value)));
}

function isClientLike(value: unknown): value is DynamoDbClientLike {
  return (
    Boolean(value) &&
    typeof (value as { send?: unknown }).send === 'function'
  );
}

/**
 * Reutiliza el cliente del repositorio cuando lo expone; si no, la sonda crea
 * uno dedicado con la cadena estándar de credenciales de AWS.
 */
function resolveRepositoryClient(
  repository: DynamoDbOrdersRepository,
): DynamoDbClientLike | undefined {
  if (!repository || typeof repository !== 'object') {
    return undefined;
  }
  const candidate = repository as unknown as {
    send?: unknown;
    getClient?: unknown;
  };

  if (typeof candidate.send === 'function') {
    const send = candidate.send as (command: unknown) => Promise<unknown>;
    return { send: (command: unknown) => send.call(repository, command) };
  }

  if (typeof candidate.getClient === 'function') {
    const getClient = candidate.getClient as () => unknown;
    const client = getClient.call(repository);
    if (isClientLike(client)) {
      return client;
    }
  }
  return undefined;
}

function resolveRepositoryTableName(
  repository: DynamoDbOrdersRepository,
): string | undefined {
  if (!repository || typeof repository !== 'object') {
    return undefined;
  }
  const candidate = repository as unknown as {
    tableName?: unknown;
    getTableName?: unknown;
  };

  const direct = normalizeText(candidate.tableName);
  if (direct) {
    return direct;
  }
  if (typeof candidate.getTableName === 'function') {
    const getTableName = candidate.getTableName as () => unknown;
    return normalizeText(getTableName.call(repository));
  }
  return undefined;
}

function buildDedicatedClient(region: string): DynamoDbClientLike {
  const configuration: DynamoDBClientConfig = { region };
  const endpoint = readEnvironment('DYNAMODB_ENDPOINT');
  if (endpoint) {
    configuration.endpoint = endpoint;
  }
  return new DynamoDBClient(configuration);
}

async function sendWithTimeout(
  client: DynamoDbClientLike,
  command: DescribeTableCommand,
  timeoutMs: number,
): Promise<unknown> {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      const error = new Error('La sonda de DynamoDB agotó su tiempo de espera');
      error.name = 'StorageHealthTimeout';
      reject(error);
    }, timeoutMs);
    timer.unref?.();
  });

  try {
    return await Promise.race([client.send(command), timeout]);
  } finally {
    if (timer) {
      clearTimeout(timer);
    }
  }
}

function extractTableDescription(
  response: unknown,
): { TableStatus?: unknown } | undefined {
  if (!response || typeof response !== 'object' || Array.isArray(response)) {
    return undefined;
  }
  const table = (response as { Table?: unknown }).Table;
  if (!table || typeof table !== 'object' || Array.isArray(table)) {
    return undefined;
  }
  return table as { TableStatus?: unknown };
}

function readErrorName(error: unknown): string {
  if (!error || typeof error !== 'object') {
    return typeof error === 'string' ? error : '';
  }
  const candidate = error as {
    name?: unknown;
    code?: unknown;
    __type?: unknown;
  };
  for (const value of [candidate.name, candidate.code, candidate.__type]) {
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  }
  return '';
}

function readStatusCode(error: unknown): number | undefined {
  if (!error || typeof error !== 'object') {
    return undefined;
  }
  const metadata = (error as { $metadata?: unknown }).$metadata;
  if (!metadata || typeof metadata !== 'object') {
    return undefined;
  }
  const statusCode = (metadata as { httpStatusCode?: unknown }).httpStatusCode;
  return typeof statusCode === 'number' ? statusCode : undefined;
}

function classifyFailure(error: unknown): {
  kind: FailureKind;
  errorName: string;
} {
  const errorName = readErrorName(error);
  const statusCode = readStatusCode(error);

  if (
    ACCESS_ERROR_NAMES.has(errorName) ||
    statusCode === 401 ||
    statusCode === 403
  ) {
    return { kind: 'ACCESS', errorName };
  }
  if (errorName === 'ResourceNotFoundException' || statusCode === 404) {
    return { kind: 'NOT_FOUND', errorName };
  }
  if (CONNECTIVITY_ERROR_NAMES.has(errorName)) {
    return { kind: 'CONNECTIVITY', errorName };
  }
  return { kind: 'UNKNOWN', errorName };
}

export { DynamoDbStorageHealth as DynamoDbStorageHealthAdapter };

// === ARCHIVO: api/src/infrastructure/http/dto/order-item-input.dto.ts ===
import { Transform, Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

import type { OrderItemInput } from '../../../domain/orders/order-item-input.model';

/**
 * Representa una línea del pedido recibida por HTTP. Las transformaciones se
 * ejecutan antes de validar para que los formularios puedan enviar números
 * como texto sin trasladar esa conversión a los casos de uso.
 */
export class OrderItemInputDto implements OrderItemInput {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'productId debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'productId es obligatorio' })
  @MaxLength(120, { message: 'productId no puede superar los 120 caracteres' })
  public productId!: string;

  @Type(() => Number)
  @IsInt({ message: 'quantity debe ser un número entero' })
  @Min(1, { message: 'quantity debe ser mayor que cero' })
  public quantity!: number;

  @Type(() => Number)
  @IsNumber(
    { allowInfinity: false, allowNaN: false, maxDecimalPlaces: 2 },
    { message: 'unitPrice debe ser un importe válido con hasta dos decimales' },
  )
  @Min(0, { message: 'unitPrice no puede ser negativo' })
  public unitPrice!: number;

  /**
   * Entrega una copia del contrato de entrada para evitar que los adaptadores
   * posteriores dependan de los decoradores o del estado del DTO HTTP.
   */
  public toOrderItemInput(): OrderItemInput {
    return {
      productId: this.productId,
      quantity: this.quantity,
      unitPrice: this.unitPrice,
    };
  }
}

// === ARCHIVO: api/src/infrastructure/http/dto/create-order.dto.ts ===
import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { CreateOrderInput } from '../../../domain/orders/create-order-input.model';
import { OrderItemInputDto } from './order-item-input.dto';

/**
 * DTO de entrada para POST /orders.
 *
 * El ValidationPipe transforma el cuerpo plano en una instancia de esta clase
 * y ejecuta las reglas declaradas antes de que el controlador delegue el caso
 * de uso. La clase implementa el contrato del dominio para que la capa HTTP no
 * filtre detalles de transporte hacia la aplicación.
 */
export class CreateOrderDto implements CreateOrderInput {
  @IsString({ message: 'customerName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'customerName es obligatorio' })
  @MaxLength(120, { message: 'customerName no puede superar 120 caracteres' })
  customerName: string;

  @IsArray({ message: 'items debe ser una colección de ítems' })
  @ArrayNotEmpty({ message: 'items debe contener al menos un ítem' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items: OrderItemInputDto[];
}

// === ARCHIVO: api/src/infrastructure/http/dto/update-order.dto.ts ===
import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { UpdateOrderInput } from '../../../domain/orders/update-order-input.model';
import { ORDER_STATUSES, OrderStatus } from '../../../domain/orders/order.model';
import { OrderItemInputDto } from './order-item-input.dto';

/**
 * DTO de entrada para PUT /orders/{orderId}.
 *
 * Todos los campos son opcionales porque la operación actualiza solo los
 * atributos enviados, pero cuando un campo está presente debe cumplir las
 * mismas reglas que en la creación. El estado se restringe al vocabulario del
 * dominio para evitar transiciones con valores desconocidos.
 */
export class UpdateOrderDto implements UpdateOrderInput {
  @IsOptional()
  @IsString({ message: 'customerName debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'customerName no puede ser una cadena vacía' })
  @MaxLength(120, { message: 'customerName no puede superar 120 caracteres' })
  customerName?: string;

  @IsOptional()
  @IsArray({ message: 'items debe ser una colección de ítems' })
  @ArrayNotEmpty({ message: 'items no puede ser una colección vacía' })
  @ValidateNested({ each: true })
  @Type(() => OrderItemInputDto)
  items?: OrderItemInputDto[];

  @IsOptional()
  @IsIn([...ORDER_STATUSES], {
    message: `status debe ser uno de: ${ORDER_STATUSES.join(', ')}`,
  })
  status?: OrderStatus;
}

// === ARCHIVO: api/src/main.ts ===
import 'reflect-metadata';

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import {
  loadRuntimeConfig,
  RuntimeConfigValidationError,
} from './config/runtime-config.loader';

const DEFAULT_PORT = 3000;

function resolvePort(rawPort: string | undefined): number {
  if (rawPort === undefined || rawPort.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawPort);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error(`El puerto configurado no es válido: ${rawPort}`);
  }
  return port;
}

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');

  // La configuración se valida antes de construir el grafo de Nest: un entorno
  // incompleto debe detener el arranque en lugar de fallar en la primera petición.
  const config = loadRuntimeConfig(process.env);
  logger.log(
    `Configuración validada para la tabla ${config.ordersTableName} en ${config.awsRegion}`,
  );

  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.enableShutdownHooks();

  const port = resolvePort(process.env.PORT);
  await app.listen(port);
  logger.log(`API de órdenes disponible en http://localhost:${port}`);
}

bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');

  if (error instanceof RuntimeConfigValidationError) {
    logger.error(
      `Configuración de ejecución inválida: ${error.issues.join(' | ')}`,
    );
  } else if (error instanceof Error) {
    logger.error(`No fue posible iniciar la API: ${error.message}`);
  } else {
    logger.error('No fue posible iniciar la API por un error desconocido');
  }

  process.exit(1);
});

// === ARCHIVO: api/src/app.module.ts ===
import { Module, Provider } from '@nestjs/common';

import { ORDER_CREATOR_PORT } from './application/ports/order-creator.port';
import { ORDER_READER_PORT } from './application/ports/order-reader.port';
import { ORDER_REMOVER_PORT } from './application/ports/order-remover.port';
import { ORDER_UPDATER_PORT } from './application/ports/order-updater.port';
import { STORAGE_HEALTH_PORT } from './application/ports/storage-health.port';
import { OrdersRuntime } from './application/runtime/orders-runtime';
import { ORDERS_TABLE_NAME, ordersTableNameProvider } from './config/orders-table-name.provider';
import { loadRuntimeConfig } from './config/runtime-config.loader';
import { runtimeConfigProvider } from './config/runtime-config.provider';
import {
  DYNAMODB_DOCUMENT_CLIENT,
  dynamodbDocumentClientProvider,
} from './infrastructure/dynamodb/dynamodb-client.provider';
import { DynamoDbOrderCreator } from './infrastructure/dynamodb/dynamodb-order-creator';
import { DynamoDbOrderReader } from './infrastructure/dynamodb/dynamodb-order-reader';
import { DynamoDbOrderRemover } from './infrastructure/dynamodb/dynamodb-order-remover';
import { DynamoDbOrderUpdater } from './infrastructure/dynamodb/dynamodb-order-updater';
import { DynamoDbOrdersRepository } from './infrastructure/dynamodb/dynamodb-orders.repository';
import { DynamoDbStorageHealth } from './infrastructure/dynamodb/dynamodb-storage-health';
import { OrderMapper } from './infrastructure/dynamodb/order.mapper';
import { HealthController } from './infrastructure/http/health.controller';
import { OrdersController } from './infrastructure/http/orders.controller';

// Cada adaptador concreto se construye una sola vez en su puerto de aplicación.
// Todos reciben el mismo cliente documental y el nombre de tabla desde el
// contenedor de DI, de modo que ninguna clase se registra como provider sin
// sus argumentos. Los controladores solo conocen los puertos, nunca el SDK.
const infrastructureProviders: Provider[] = [
  runtimeConfigProvider,
  ordersTableNameProvider,
  dynamodbDocumentClientProvider,
  OrderMapper,
  {
    provide: DynamoDbOrdersRepository,
    useClass: DynamoDbOrdersRepository,
  },
  {
    provide: DynamoDbStorageHealth,
    useFactory: (ordersRepository: DynamoDbOrdersRepository) =>
      new DynamoDbStorageHealth(ordersRepository),
    inject: [DynamoDbOrdersRepository],
  },
];

const adapterPortProviders: Provider[] = [
  {
    provide: ORDER_CREATOR_PORT,
    useFactory: (
      client: ConstructorParameters<typeof DynamoDbOrderCreator>[0],
      tableName: string,
    ) => new DynamoDbOrderCreator(client, tableName),
    inject: [DYNAMODB_DOCUMENT_CLIENT, ORDERS_TABLE_NAME],
  },
  {
    provide: ORDER_READER_PORT,
    useFactory: (
      client: ConstructorParameters<typeof DynamoDbOrderReader>[0],
      tableName: string,
    ) => new DynamoDbOrderReader(client, tableName),
    inject: [DYNAMODB_DOCUMENT_CLIENT, ORDERS_TABLE_NAME],
  },
  {
    provide: ORDER_UPDATER_PORT,
    useFactory: (
      client: ConstructorParameters<typeof DynamoDbOrderUpdater>[0],
      tableName: string,
    ) => new DynamoDbOrderUpdater(client, tableName),
    inject: [DYNAMODB_DOCUMENT_CLIENT, ORDERS_TABLE_NAME],
  },
  {
    provide: ORDER_REMOVER_PORT,
    useFactory: (
      client: ConstructorParameters<typeof DynamoDbOrderRemover>[0],
      tableName: string,
    ) => new DynamoDbOrderRemover(client, tableName),
    inject: [DYNAMODB_DOCUMENT_CLIENT, ORDERS_TABLE_NAME],
  },
];

const applicationProviders: Provider[] = [
  {
    provide: OrdersRuntime,
    useFactory: (storageHealth: DynamoDbStorageHealth) =>
      new OrdersRuntime(loadRuntimeConfig(process.env), storageHealth),
    inject: [DynamoDbStorageHealth],
  },
  {
    provide: STORAGE_HEALTH_PORT,
    useExisting: DynamoDbStorageHealth,
  },
];

@Module({
  controllers: [HealthController, OrdersController],
  providers: [...infrastructureProviders, ...adapterPortProviders, ...applicationProviders],
  exports: [OrdersRuntime, DynamoDbOrdersRepository],
})
export class AppModule {}

// === ARCHIVO: api/src/infrastructure/http/orders.controller.ts ===
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Inject,
  Param,
  Post,
  Put,
} from '@nestjs/common';

import {
  ORDER_CREATOR_PORT,
  OrderCreatorPort,
} from '../../application/ports/order-creator.port';
import {
  ORDER_READER_PORT,
  OrderReaderPort,
} from '../../application/ports/order-reader.port';
import {
  ORDER_REMOVER_PORT,
  OrderRemoverPort,
} from '../../application/ports/order-remover.port';
import {
  ORDER_UPDATER_PORT,
  OrderUpdaterPort,
} from '../../application/ports/order-updater.port';
import { CreateOrderInput } from '../../domain/orders/create-order-input.model';
import { DeleteOrderResult } from '../../domain/orders/delete-order-result.model';
import { OrderItemInput } from '../../domain/orders/order-item-input.model';
import {
  isOrderStatus,
  Order,
} from '../../domain/orders/order.model';
import {
  OrderDomainError,
  OrderNotFoundError,
  OrderValidationError,
} from '../../domain/orders/orders.errors';
import {
  UpdateOrderInput,
  UpdateOrderInputData,
} from '../../domain/orders/update-order-input.model';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

/**
 * Capa HTTP de órdenes. Los manejadores solo traducen la petición a los
 * puertos de aplicación y las excepciones a códigos HTTP; no contienen
 * lógica de persistencia.
 */
@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(ORDER_CREATOR_PORT)
    private readonly orderCreator: OrderCreatorPort,
    @Inject(ORDER_READER_PORT)
    private readonly orderReader: OrderReaderPort,
    @Inject(ORDER_UPDATER_PORT)
    private readonly orderUpdater: OrderUpdaterPort,
    @Inject(ORDER_REMOVER_PORT)
    private readonly orderRemover: OrderRemoverPort,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async receiveOrder(@Body() payload: CreateOrderDto): Promise<Order> {
    try {
      return await this.orderCreator.create(this.toCreateOrderInput(payload));
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  @Get()
  async fetchOrders(): Promise<Order[]> {
    try {
      return await this.orderReader.list();
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  @Get(':orderId')
  async getById(@Param('orderId') orderId: string): Promise<Order> {
    try {
      const normalizedOrderId = this.requireOrderId(orderId);
      const orders = await this.orderReader.list();
      const order = orders.find(
        (candidate) => candidate.orderId === normalizedOrderId,
      );

      if (!order) {
        throw new OrderNotFoundError(normalizedOrderId);
      }
      return order;
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  @Put(':orderId')
  async update(
    @Param('orderId') orderId: string,
    @Body() payload: UpdateOrderDto,
  ): Promise<Order> {
    try {
      return await this.orderUpdater.update(
        this.requireOrderId(orderId),
        this.toUpdateOrderInput(payload),
      );
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  @Delete(':orderId')
  async remove(@Param('orderId') orderId: string): Promise<DeleteOrderResult> {
    try {
      const normalizedOrderId = this.requireOrderId(orderId);
      await this.orderRemover.remove(normalizedOrderId);
      return DeleteOrderResult.success(normalizedOrderId);
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  private toCreateOrderInput(payload: CreateOrderDto): CreateOrderInput {
    if (!payload || typeof payload !== 'object') {
      throw new OrderValidationError(['El cuerpo de la petición es obligatorio']);
    }

    const customerName =
      typeof payload.customerName === 'string'
        ? payload.customerName.trim()
        : '';
    if (customerName.length === 0) {
      throw new OrderValidationError([
        'customerName debe ser un texto no vacío',
      ]);
    }

    if (!Array.isArray(payload.items) || payload.items.length === 0) {
      throw new OrderValidationError([
        'items debe contener al menos un ítem de la orden',
      ]);
    }

    const items = payload.items.map((item, index) =>
      this.toOrderItemInput(item, index),
    );

    return new CreateOrderInput({ customerName, items });
  }

  private toUpdateOrderInput(payload: UpdateOrderDto): UpdateOrderInput {
    if (!payload || typeof payload !== 'object') {
      throw new OrderValidationError(['El cuerpo de la petición es obligatorio']);
    }

    const input: UpdateOrderInputData = {};

    if (payload.customerName !== undefined) {
      if (
        typeof payload.customerName !== 'string' ||
        payload.customerName.trim().length === 0
      ) {
        throw new OrderValidationError([
          'customerName debe ser un texto no vacío',
        ]);
      }
      input.customerName = payload.customerName.trim();
    }

    if (payload.items !== undefined) {
      if (!Array.isArray(payload.items) || payload.items.length === 0) {
        throw new OrderValidationError([
          'items debe contener al menos un ítem cuando se envía',
        ]);
      }
      input.items = payload.items.map((item, index) =>
        this.toOrderItemInput(item, index),
      );
    }

    if (payload.status !== undefined) {
      if (!isOrderStatus(payload.status)) {
        throw new OrderValidationError([
          'status debe ser PENDING, CONFIRMED o CANCELLED',
        ]);
      }
      input.status = payload.status;
    }

    if (
      input.customerName === undefined &&
      input.items === undefined &&
      input.status === undefined
    ) {
      throw new OrderValidationError([
        'La actualización debe incluir customerName, items o status',
      ]);
    }

    return new UpdateOrderInput(input);
  }

  private toOrderItemInput(rawItem: unknown, index: number): OrderItemInput {
    if (
      !rawItem ||
      typeof rawItem !== 'object' ||
      Array.isArray(rawItem)
    ) {
      throw new OrderValidationError([
        `items[${index}] debe ser un objeto con productId, quantity y unitPrice`,
      ]);
    }

    const record = rawItem as Record<string, unknown>;
    const productId =
      typeof record.productId === 'string' ? record.productId.trim() : '';

    if (productId.length === 0) {
      throw new OrderValidationError([
        `items[${index}].productId debe ser un texto no vacío`,
      ]);
    }
    if (
      typeof record.quantity !== 'number' ||
      !Number.isInteger(record.quantity) ||
      record.quantity <= 0
    ) {
      throw new OrderValidationError([
        `items[${index}].quantity debe ser un entero positivo`,
      ]);
    }
    if (
      typeof record.unitPrice !== 'number' ||
      !Number.isFinite(record.unitPrice) ||
      record.unitPrice < 0
    ) {
      throw new OrderValidationError([
        `items[${index}].unitPrice debe ser un número mayor o igual que cero`,
      ]);
    }

    return new OrderItemInput({
      productId,
      quantity: record.quantity,
      unitPrice: record.unitPrice,
    });
  }

  private requireOrderId(orderId: string): string {
    const normalizedOrderId =
      typeof orderId === 'string' ? orderId.trim() : '';

    if (normalizedOrderId.length === 0) {
      throw new OrderValidationError(['orderId es obligatorio']);
    }
    return normalizedOrderId;
  }

  private toHttpException(error: unknown): HttpException {
    if (error instanceof HttpException) {
      return error;
    }

    if (error instanceof OrderDomainError) {
      const body: Record<string, unknown> = {
        statusCode: error.httpStatus,
        error: error.code,
        message: error.message,
      };
      if (error.issues.length > 0) {
        body.issues = error.issues;
      }
      return new HttpException(body, error.httpStatus);
    }

    const errorName = error instanceof Error ? error.name : 'Error';
    const status = this.resolveErrorStatus(errorName);
    const rawMessage =
      error instanceof Error ? error.message : 'Error inesperado';
    const message =
      status === HttpStatus.INTERNAL_SERVER_ERROR
        ? 'No fue posible completar la operación de órdenes'
        : rawMessage;

    return new HttpException(
      {
        statusCode: status,
        error: errorName,
        message,
      },
      status,
    );
  }

  private resolveErrorStatus(errorName: string): number {
    switch (errorName) {
      case 'OrderValidationError':
      case 'RuntimeConfigValidationError':
        return HttpStatus.BAD_REQUEST;
      case 'OrderNotFoundError':
        return HttpStatus.NOT_FOUND;
      case 'OrderConflictError':
      case 'ConditionalCheckFailedException':
        return HttpStatus.CONFLICT;
      case 'OrderStorageError':
      case 'RuntimeConfigurationError':
      case 'StorageReadinessError':
        return HttpStatus.SERVICE_UNAVAILABLE;
      default:
        return HttpStatus.INTERNAL_SERVER_ERROR;
    }
  }
}

// === ARCHIVO: api/src/infrastructure/http/health.controller.ts ===
import { Controller, Get, Inject } from '@nestjs/common';

import { OrdersRuntime } from '../../application/runtime/orders-runtime';
import { RuntimeStatus } from '../../application/runtime/runtime-status.model';

@Controller('health')
export class HealthController {
  constructor(
    @Inject(OrdersRuntime)
    private readonly ordersRuntime: OrdersRuntime,
  ) {}

  @Get()
  async getHealth(): Promise<RuntimeStatus> {
    return this.ordersRuntime.assertReady();
  }
}

// === ARCHIVO: client/src/main.tsx ===
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './app/App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    'No se encontró el elemento raíz "root". Verifica que index.html contenga <div id="root"></div>.',
  );
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// === ARCHIVO: client/package.json ===
{
  "name": "reto-react",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "tsc --noEmit && vite build",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "vitest": "4.0.18"
  },
  "devDependencies": {
    "@types/react": "18.3.31",
    "@types/react-dom": "18.3.7",
    "@vitejs/plugin-react": "4.7.0",
    "typescript": "5.7.3",
    "vite": "5.4.21"
  }
}

// === ARCHIVO: client/tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": [
      "ES2020",
      "DOM",
      "DOM.Iterable"
    ],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "strictPropertyInitialization": false,
    "noEmit": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "allowImportingTsExtensions": true,
    "useDefineForClassFields": true,
    "types": [
      "vite/client"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts",
    "src/**/*.spec.tsx"
  ]
}

// === ARCHIVO: client/vite.config.ts ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });

// === ARCHIVO: client/index.html ===
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Reto</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

// === ARCHIVO: client/src/vite-env.d.ts ===
/// <reference types="vite/client" />

// === ARCHIVO: client/src/config/api-config.ts ===
export const DEFAULT_API_BASE_URL = 'http://localhost:3000';
export const API_REQUEST_TIMEOUT_MS = 15000;

export interface ApiConfig {
  readonly baseUrl: string;
  readonly timeoutMs: number;
}

function normalizeBaseUrl(rawValue: string): string {
  const trimmedValue = rawValue.trim();

  if (!trimmedValue) {
    return DEFAULT_API_BASE_URL;
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(trimmedValue);
  } catch {
    throw new Error(
      `VITE_API_BASE_URL no es una URL válida: "${trimmedValue}".`,
    );
  }

  if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
    throw new Error(
      'VITE_API_BASE_URL debe usar el protocolo http o https.',
    );
  }

  const normalizedPath = parsedUrl.pathname.replace(/\/+$/, '');
  return `${parsedUrl.origin}${normalizedPath}`;
}

export function resolveApiBaseUrl(): string {
  const rawValue: unknown = import.meta.env.VITE_API_BASE_URL;

  if (typeof rawValue !== 'string' || rawValue.trim().length === 0) {
    return DEFAULT_API_BASE_URL;
  }

  return normalizeBaseUrl(rawValue);
}

export function buildApiUrl(
  path: string,
  baseUrl: string = resolveApiBaseUrl(),
): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const normalizedBase = normalizeBaseUrl(baseUrl);

  return `${normalizedBase}${normalizedPath}`;
}

// Base URL resuelta una sola vez al cargar el módulo; los adaptadores HTTP la consumen como valor por defecto.
export const API_BASE_URL: string = resolveApiBaseUrl();

export const apiConfig: ApiConfig = Object.freeze({
  baseUrl: resolveApiBaseUrl(),
  timeoutMs: API_REQUEST_TIMEOUT_MS,
});

// === ARCHIVO: client/src/features/orders/model/order.ts ===
export const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface OrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  createdAt: string;
  updatedAt: string;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  CANCELLED: 'Cancelada',
};

export function isOrderStatus(value: unknown): value is OrderStatus {
  return (
    typeof value === 'string' &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

export function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.productId === 'string' &&
    typeof candidate.quantity === 'number' &&
    Number.isFinite(candidate.quantity) &&
    typeof candidate.unitPrice === 'number' &&
    Number.isFinite(candidate.unitPrice)
  );
}

export function isOrder(value: unknown): value is Order {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.orderId === 'string' &&
    typeof candidate.customerName === 'string' &&
    Array.isArray(candidate.items) &&
    candidate.items.every(isOrderItem) &&
    isOrderStatus(candidate.status) &&
    typeof candidate.total === 'number' &&
    Number.isFinite(candidate.total) &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

export function calculateOrderTotal(items: readonly OrderItem[]): number {
  const total = items.reduce(
    (accumulator, item) => accumulator + item.quantity * item.unitPrice,
    0,
  );

  return Math.round((total + Number.EPSILON) * 100) / 100;
}

export function canEditOrder(order: Order): boolean {
  return order.status !== 'CANCELLED';
}

// === ARCHIVO: client/src/features/orders/model/order-item-input.ts ===
export interface OrderItemInput {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderItemInputErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

export function createOrderItemInput(
  productId = '',
  quantity = 1,
  unitPrice = 0,
): OrderItemInput {
  return {
    productId,
    quantity,
    unitPrice,
  };
}

export function validateOrderItemInput(
  input: OrderItemInput,
): OrderItemInputErrors {
  const errors: OrderItemInputErrors = {};

  if (input.productId.trim().length === 0) {
    errors.productId = 'El identificador del producto es obligatorio.';
  }

  if (!Number.isInteger(input.quantity) || input.quantity < 1) {
    errors.quantity = 'La cantidad debe ser un entero mayor o igual que 1.';
  }

  if (!Number.isFinite(input.unitPrice) || input.unitPrice <= 0) {
    errors.unitPrice = 'El precio unitario debe ser mayor que cero.';
  }

  return errors;
}

export function hasOrderItemInputErrors(
  errors: OrderItemInputErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function calculateOrderItemSubtotal(input: OrderItemInput): number {
  const subtotal = input.quantity * input.unitPrice;

  return Math.round((subtotal + Number.EPSILON) * 100) / 100;
}

export function normalizeOrderItemInput(
  input: OrderItemInput,
): OrderItemInput {
  return {
    productId: input.productId.trim(),
    quantity: input.quantity,
    unitPrice: Math.round((input.unitPrice + Number.EPSILON) * 100) / 100,
  };
}

// === ARCHIVO: client/src/features/orders/model/create-order-input.ts ===
import type {
  OrderItemInput,
  OrderItemInputErrors,
} from './order-item-input';
import {
  hasOrderItemInputErrors,
  normalizeOrderItemInput,
  validateOrderItemInput,
} from './order-item-input';

export interface CreateOrderInput {
  customerName: string;
  items: OrderItemInput[];
}

export interface CreateOrderInputErrors {
  customerName?: string;
  items?: string;
  itemErrors?: OrderItemInputErrors[];
}

export function createEmptyCreateOrderInput(): CreateOrderInput {
  return {
    customerName: '',
    items: [],
  };
}

export function validateCreateOrderInput(
  input: CreateOrderInput,
): CreateOrderInputErrors {
  const errors: CreateOrderInputErrors = {};

  if (input.customerName.trim().length < 2) {
    errors.customerName =
      'El nombre del cliente debe tener al menos 2 caracteres.';
  }

  if (input.items.length === 0) {
    errors.items = 'La orden debe incluir al menos una línea.';
  }

  const itemErrors = input.items.map((item) => validateOrderItemInput(item));
  const hasInvalidItems = itemErrors.some((itemError) =>
    hasOrderItemInputErrors(itemError),
  );

  if (hasInvalidItems) {
    errors.itemErrors = itemErrors;
  }

  return errors;
}

export function hasCreateOrderInputErrors(
  errors: CreateOrderInputErrors,
): boolean {
  return (
    errors.customerName !== undefined ||
    errors.items !== undefined ||
    errors.itemErrors !== undefined
  );
}

export function normalizeCreateOrderInput(
  input: CreateOrderInput,
): CreateOrderInput {
  return {
    customerName: input.customerName.trim(),
    items: input.items.map((item) => normalizeOrderItemInput(item)),
  };
}

// === ARCHIVO: client/src/features/orders/model/update-order-input.ts ===
import {
  isOrderStatus,
  ORDER_STATUS_LABELS,
  type OrderStatus,
} from './order';
import type {
  OrderItemInput,
  OrderItemInputErrors,
} from './order-item-input';
import {
  hasOrderItemInputErrors,
  normalizeOrderItemInput,
  validateOrderItemInput,
} from './order-item-input';

export interface UpdateOrderInput {
  customerName?: string;
  items?: OrderItemInput[];
  status?: OrderStatus;
}

export interface UpdateOrderInputErrors {
  customerName?: string;
  items?: string;
  status?: string;
  itemErrors?: OrderItemInputErrors[];
}

export function createEmptyUpdateOrderInput(): UpdateOrderInput {
  return {};
}

export function hasUpdateOrderChanges(input: UpdateOrderInput): boolean {
  return (
    input.customerName !== undefined ||
    input.items !== undefined ||
    input.status !== undefined
  );
}

export function validateUpdateOrderInput(
  input: UpdateOrderInput,
): UpdateOrderInputErrors {
  const errors: UpdateOrderInputErrors = {};

  if (!hasUpdateOrderChanges(input)) {
    errors.customerName = 'Debes indicar al menos un cambio para la orden.';
    return errors;
  }

  if (
    input.customerName !== undefined &&
    input.customerName.trim().length < 2
  ) {
    errors.customerName =
      'El nombre del cliente debe tener al menos 2 caracteres.';
  }

  if (input.items !== undefined) {
    if (input.items.length === 0) {
      errors.items = 'La orden debe conservar al menos una línea.';
    } else {
      const itemErrors = input.items.map((item) =>
        validateOrderItemInput(item),
      );
      const hasInvalidItems = itemErrors.some((itemError) =>
        hasOrderItemInputErrors(itemError),
      );

      if (hasInvalidItems) {
        errors.itemErrors = itemErrors;
      }
    }
  }

  if (input.status !== undefined && !isOrderStatus(input.status)) {
    errors.status = 'El estado de la orden no es válido.';
  }

  return errors;
}

export function hasUpdateOrderInputErrors(
  errors: UpdateOrderInputErrors,
): boolean {
  return Object.keys(errors).length > 0;
}

export function describeUpdateOrderStatus(status: OrderStatus): string {
  return ORDER_STATUS_LABELS[status];
}

export function normalizeUpdateOrderInput(
  input: UpdateOrderInput,
): UpdateOrderInput {
  const normalizedInput: UpdateOrderInput = {};

  if (input.customerName !== undefined) {
    normalizedInput.customerName = input.customerName.trim();
  }

  if (input.items !== undefined) {
    normalizedInput.items = input.items.map((item) =>
      normalizeOrderItemInput(item),
    );
  }

  if (input.status !== undefined) {
    normalizedInput.status = input.status;
  }

  return normalizedInput;
}

// === ARCHIVO: client/src/features/orders/model/delete-order-result.ts ===
export interface DeleteOrderResult {
  orderId: string;
  deleted: boolean;
}

export function isDeleteOrderResult(
  value: unknown,
): value is DeleteOrderResult {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.orderId === 'string' &&
    candidate.orderId.trim().length > 0 &&
    typeof candidate.deleted === 'boolean'
  );
}

export function wasOrderDeleted(result: DeleteOrderResult): boolean {
  return result.deleted === true;
}

export function assertOrderDeleted(result: DeleteOrderResult): void {
  if (!isDeleteOrderResult(result)) {
    throw new Error('La respuesta de eliminación de la orden no es válida.');
  }

  if (!result.deleted) {
    throw new Error(
      `El API no confirmó la eliminación de la orden ${result.orderId}.`,
    );
  }
}

export function describeDeleteOrderResult(
  result: DeleteOrderResult,
): string {
  if (result.deleted) {
    return `La orden ${result.orderId} fue eliminada correctamente.`;
  }

  return `La orden ${result.orderId} no pudo eliminarse.`;
}

export function removeDeletedOrder<T extends { orderId: string }>(
  orders: readonly T[],
  result: DeleteOrderResult,
): T[] {
  if (!result.deleted) {
    return [...orders];
  }

  return orders.filter((order) => order.orderId !== result.orderId);
}

// === ARCHIVO: client/src/features/orders/hooks/use-create-order.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import * as OrdersApiModule from '../ports/orders-api';
import type { CreateOrderInput } from '../model/create-order-input';
import type { Order } from '../model/order';
import type { OrdersApi } from '../ports/orders-api';

export interface UseCreateOrderOptions {
  readonly api?: OrdersApi | null;
  readonly ordersApi?: OrdersApi | null;
}

export interface UseCreateOrderResult {
  create(input: CreateOrderInput): Promise<Order | null>;
  isSubmitting: boolean;
  error: string | null;
  order: Order | null;
}

type OrdersApiSource = OrdersApi | UseCreateOrderOptions | null;
type CreateOrderMethod = (input: CreateOrderInput) => Promise<Order> | Order;

const CREATE_METHOD_NAMES = [
  'createOrder',
  'create',
  'addOrder',
  'placeOrder',
] as const;

const API_METHOD_NAMES = [
  'createOrder',
  'create',
  'listOrders',
  'list',
  'updateOrder',
  'update',
  'deleteOrder',
  'remove',
  'getHealth',
] as const;

let configuredOrdersApi: OrdersApi | null = null;
let exportedInstance: OrdersApi | null = null;

export function configureOrdersApi(api: OrdersApi | null): void {
  configuredOrdersApi = api;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    (typeof value === 'object' || typeof value === 'function') &&
    value !== null
  );
}

function isApiCandidate(value: unknown): value is OrdersApi {
  if (!isRecord(value)) {
    return false;
  }

  return API_METHOD_NAMES.some(
    (methodName) => typeof value[methodName] === 'function',
  );
}

function resolveExportedApi(): OrdersApi | null {
  const moduleExports = OrdersApiModule as unknown as Record<string, unknown>;
  const candidates: unknown[] = [
    moduleExports.ordersApi,
    moduleExports.OrdersApi,
    moduleExports.default,
    moduleExports.api,
    moduleExports.ordersApiClient,
  ];

  for (const candidate of candidates) {
    if (isApiCandidate(candidate)) {
      return candidate;
    }
  }

  for (const candidate of candidates) {
    if (typeof candidate !== 'function') {
      continue;
    }

    try {
      const instance = new (candidate as new () => unknown)();

      if (isApiCandidate(instance)) {
        exportedInstance = instance;
        return instance;
      }
    } catch {
      // El export no es una clase de cliente instanciable sin argumentos.
    }
  }

  if (exportedInstance !== null) {
    return exportedInstance;
  }

  const hasExportedOperations = API_METHOD_NAMES.some(
    (methodName) => typeof moduleExports[methodName] === 'function',
  );

  if (hasExportedOperations) {
    return moduleExports as unknown as OrdersApi;
  }

  const globalRecord = globalThis as Record<string, unknown>;
  const globalCandidate =
    globalRecord.__ORDERS_API__ ?? globalRecord.__ordersApi__;

  return isApiCandidate(globalCandidate) ? globalCandidate : null;
}

function isOptions(
  source: OrdersApiSource | undefined,
): source is UseCreateOrderOptions {
  if (!isRecord(source)) {
    return false;
  }

  return 'api' in source || 'ordersApi' in source;
}

function resolveApi(source: OrdersApiSource | undefined): OrdersApi | null {
  if (isOptions(source)) {
    return (
      source.api ??
      source.ordersApi ??
      configuredOrdersApi ??
      resolveExportedApi()
    );
  }

  return source ?? configuredOrdersApi ?? resolveExportedApi();
}

function findCreateOrderMethod(api: OrdersApi): CreateOrderMethod | null {
  const record = api as unknown as Record<string, unknown>;

  for (const methodName of CREATE_METHOD_NAMES) {
    const candidate = record[methodName];

    if (typeof candidate === 'function') {
      return candidate.bind(api) as CreateOrderMethod;
    }
  }

  return null;
}

function toErrorMessage(caught: unknown, fallback: string): string {
  if (caught instanceof Error && caught.message.trim().length > 0) {
    return caught.message;
  }

  if (typeof caught === 'string' && caught.trim().length > 0) {
    return caught.trim();
  }

  return fallback;
}

export function useCreateOrder(
  source?: OrdersApiSource,
): UseCreateOrderResult {
  throw new Error('TODO(reto): useCreateOrder');
}

export default useCreateOrder;

// === ARCHIVO: client/src/features/orders/hooks/use-orders.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import * as OrdersApiModule from '../ports/orders-api';
import type { Order } from '../model/order';
import type { OrdersApi } from '../ports/orders-api';

export interface UseOrdersOptions {
  readonly api?: OrdersApi | null;
  readonly ordersApi?: OrdersApi | null;
  readonly initialOrders?: readonly Order[];
}

export interface UseOrdersResult {
  orders: Order[];
  isLoading: boolean;
  error: string | null;
  reload(): Promise<void>;
}

type OrdersApiSource = OrdersApi | UseOrdersOptions | null;
type ListOrdersMethod = () =>
  | Promise<readonly Order[]>
  | readonly Order[];

const LIST_METHOD_NAMES = [
  'listOrders',
  'list',
  'getOrders',
  'fetchOrders',
  'getAllOrders',
] as const;

const API_METHOD_NAMES = [
  'createOrder',
  'create',
  'listOrders',
  'list',
  'updateOrder',
  'update',
  'deleteOrder',
  'remove',
  'getHealth',
] as const;

let configuredOrdersApi: OrdersApi | null = null;
let exportedInstance: OrdersApi | null = null;

export function configureOrdersApi(api: OrdersApi | null): void {
  configuredOrdersApi = api;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    (typeof value === 'object' || typeof value === 'function') &&
    value !== null
  );
}

function isApiCandidate(value: unknown): value is OrdersApi {
  if (!isRecord(value)) {
    return false;
  }

  return API_METHOD_NAMES.some(
    (methodName) => typeof value[methodName] === 'function',
  );
}

function resolveExportedApi(): OrdersApi | null {
  const moduleExports = OrdersApiModule as unknown as Record<string, unknown>;
  const candidates: unknown[] = [
    moduleExports.ordersApi,
    moduleExports.OrdersApi,
    moduleExports.default,
    moduleExports.api,
    moduleExports.ordersApiClient,
  ];

  for (const candidate of candidates) {
    if (isApiCandidate(candidate)) {
      return candidate;
    }
  }

  for (const candidate of candidates) {
    if (typeof candidate !== 'function') {
      continue;
    }

    try {
      const instance = new (candidate as new () => unknown)();

      if (isApiCandidate(instance)) {
        exportedInstance = instance;
        return instance;
      }
    } catch {
      // El export no es una clase de cliente instanciable sin argumentos.
    }
  }

  if (exportedInstance !== null) {
    return exportedInstance;
  }

  const hasExportedOperations = API_METHOD_NAMES.some(
    (methodName) => typeof moduleExports[methodName] === 'function',
  );

  if (hasExportedOperations) {
    return moduleExports as unknown as OrdersApi;
  }

  const globalRecord = globalThis as Record<string, unknown>;
  const globalCandidate =
    globalRecord.__ORDERS_API__ ?? globalRecord.__ordersApi__;

  return isApiCandidate(globalCandidate) ? globalCandidate : null;
}

function isOptions(
  source: OrdersApiSource | undefined,
): source is UseOrdersOptions {
  if (!isRecord(source)) {
    return false;
  }

  return 'api' in source || 'ordersApi' in source || 'initialOrders' in source;
}

function resolveApi(source: OrdersApiSource | undefined): OrdersApi | null {
  if (isOptions(source)) {
    return (
      source.api ??
      source.ordersApi ??
      configuredOrdersApi ??
      resolveExportedApi()
    );
  }

  return source ?? configuredOrdersApi ?? resolveExportedApi();
}

function findListOrdersMethod(api: OrdersApi): ListOrdersMethod | null {
  const record = api as unknown as Record<string, unknown>;

  for (const methodName of LIST_METHOD_NAMES) {
    const candidate = record[methodName];

    if (typeof candidate === 'function') {
      return candidate.bind(api) as ListOrdersMethod;
    }
  }

  return null;
}

function toErrorMessage(caught: unknown, fallback: string): string {
  if (caught instanceof Error && caught.message.trim().length > 0) {
    return caught.message;
  }

  if (typeof caught === 'string' && caught.trim().length > 0) {
    return caught.trim();
  }

  return fallback;
}

function readInitialOrders(
  source: OrdersApiSource | undefined,
  options: UseOrdersOptions | readonly Order[] | undefined,
): Order[] {
  let selected: readonly Order[] | undefined;

  if (Array.isArray(options)) {
    selected = options as readonly Order[];
  } else if (options !== undefined) {
    selected = (options as UseOrdersOptions).initialOrders;
  }

  if (selected === undefined && isOptions(source)) {
    selected = source.initialOrders;
  }

  return selected === undefined ? [] : [...selected];
}

export function useOrders(
  source?: OrdersApiSource,
  options?: UseOrdersOptions | readonly Order[],
): UseOrdersResult {
  throw new Error('TODO(reto): useOrders');
}

export default useOrders;

// === ARCHIVO: client/src/features/orders/hooks/use-update-order.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import * as OrdersApiModule from '../ports/orders-api';
import type { Order } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';
import type { OrdersApi } from '../ports/orders-api';

export interface UpdateOrdersCollectionOptions {
  readonly orders?: readonly Order[];
  readonly initialOrders?: readonly Order[];
  readonly setOrders?: (orders: Order[]) => void;
  readonly onOrdersChange?: (orders: Order[]) => void;
  readonly onChange?: (orders: Order[]) => void;
}

export interface UseUpdateOrderOptions extends UpdateOrdersCollectionOptions {
  readonly api?: OrdersApi | null;
  readonly ordersApi?: OrdersApi | null;
}

export interface UseUpdateOrderResult {
  update(id: string, input: UpdateOrderInput): Promise<Order | null>;
  isSaving: boolean;
  error: string | null;
  orders: Order[];
  order: Order | null;
}

export type UpdateOrdersCollectionSource =
  | readonly Order[]
  | Order
  | UpdateOrdersCollectionOptions
  | ((orders: Order[]) => void);

type OrdersApiSource = OrdersApi | UseUpdateOrderOptions | null;
type UpdateOrderMethod = (
  id: string,
  input: UpdateOrderInput,
) => Promise<Order> | Order;

const UPDATE_METHOD_NAMES = [
  'updateOrder',
  'update',
  'replaceOrder',
  'saveOrder',
] as const;

const API_METHOD_NAMES = [
  'createOrder',
  'create',
  'listOrders',
  'list',
  'updateOrder',
  'update',
  'deleteOrder',
  'remove',
  'getHealth',
] as const;

let configuredOrdersApi: OrdersApi | null = null;
let exportedInstance: OrdersApi | null = null;

export function configureOrdersApi(api: OrdersApi | null): void {
  configuredOrdersApi = api;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    (typeof value === 'object' || typeof value === 'function') &&
    value !== null
  );
}

function isApiCandidate(value: unknown): value is OrdersApi {
  if (!isRecord(value)) {
    return false;
  }

  return API_METHOD_NAMES.some(
    (methodName) => typeof value[methodName] === 'function',
  );
}

function resolveExportedApi(): OrdersApi | null {
  const moduleExports = OrdersApiModule as unknown as Record<string, unknown>;
  const candidates: unknown[] = [
    moduleExports.ordersApi,
    moduleExports.OrdersApi,
    moduleExports.default,
    moduleExports.api,
    moduleExports.ordersApiClient,
  ];

  for (const candidate of candidates) {
    if (isApiCandidate(candidate)) {
      return candidate;
    }
  }

  for (const candidate of candidates) {
    if (typeof candidate !== 'function') {
      continue;
    }

    try {
      const instance = new (candidate as new () => unknown)();

      if (isApiCandidate(instance)) {
        exportedInstance = instance;
        return instance;
      }
    } catch {
      // El export no es una clase de cliente instanciable sin argumentos.
    }
  }

  if (exportedInstance !== null) {
    return exportedInstance;
  }

  const hasExportedOperations = API_METHOD_NAMES.some(
    (methodName) => typeof moduleExports[methodName] === 'function',
  );

  if (hasExportedOperations) {
    return moduleExports as unknown as OrdersApi;
  }

  const globalRecord = globalThis as Record<string, unknown>;
  const globalCandidate =
    globalRecord.__ORDERS_API__ ?? globalRecord.__ordersApi__;

  return isApiCandidate(globalCandidate) ? globalCandidate : null;
}

function isSourceOptions(
  source: OrdersApiSource | undefined,
): source is UseUpdateOrderOptions {
  if (!isRecord(source)) {
    return false;
  }

  return (
    'api' in source ||
    'ordersApi' in source ||
    'orders' in source ||
    'initialOrders' in source ||
    'setOrders' in source ||
    'onOrdersChange' in source ||
    'onChange' in source
  );
}

function resolveApi(source: OrdersApiSource | undefined): OrdersApi | null {
  if (isSourceOptions(source)) {
    return (
      source.api ??
      source.ordersApi ??
      configuredOrdersApi ??
      resolveExportedApi()
    );
  }

  return source ?? configuredOrdersApi ?? resolveExportedApi();
}

function findUpdateOrderMethod(api: OrdersApi): UpdateOrderMethod | null {
  const record = api as unknown as Record<string, unknown>;

  for (const methodName of UPDATE_METHOD_NAMES) {
    const candidate = record[methodName];

    if (typeof candidate === 'function') {
      return candidate.bind(api) as UpdateOrderMethod;
    }
  }

  return null;
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.orderId === 'string' && Array.isArray(value.items);
}

function isCollectionOptions(
  value: unknown,
): value is UpdateOrdersCollectionOptions {
  if (!isRecord(value) || Array.isArray(value) || isOrder(value)) {
    return false;
  }

  return (
    'orders' in value ||
    'initialOrders' in value ||
    'setOrders' in value ||
    'onOrdersChange' in value ||
    'onChange' in value
  );
}

function readCollectionOrders(
  collection: UpdateOrdersCollectionSource | null | undefined,
): Order[] | null {
  if (Array.isArray(collection)) {
    return [...collection];
  }

  if (isOrder(collection)) {
    return [collection];
  }

  if (isCollectionOptions(collection)) {
    const configuredOrders =
      collection.orders ?? collection.initialOrders;

    return configuredOrders === undefined
      ? []
      : [...configuredOrders];
  }

  return null;
}

function readInitialOrders(
  source: OrdersApiSource | undefined,
  collection: UpdateOrdersCollectionSource | null | undefined,
): Order[] {
  const collectionOrders = readCollectionOrders(collection);

  if (collectionOrders !== null) {
    return collectionOrders;
  }

  if (isSourceOptions(source)) {
    const sourceOrders = source.orders ?? source.initialOrders;

    if (sourceOrders !== undefined) {
      return [...sourceOrders];
    }
  }

  return [];
}

function toErrorMessage(caught: unknown, fallback: string): string {
  if (caught instanceof Error && caught.message.trim().length > 0) {
    return caught.message;
  }

  if (typeof caught === 'string' && caught.trim().length > 0) {
    return caught.trim();
  }

  return fallback;
}

export function useUpdateOrder(
  source?: OrdersApiSource,
  collection?: UpdateOrdersCollectionSource | null,
  collectionChange?:
    | UpdateOrdersCollectionOptions
    | ((orders: Order[]) => void)
    | null,
): UseUpdateOrderResult {
  throw new Error('TODO(reto): useUpdateOrder');
}

export default useUpdateOrder;

// === ARCHIVO: client/src/features/orders/hooks/use-delete-order.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { useCallback, useEffect, useRef, useState } from 'react';
import * as OrdersApiModule from '../ports/orders-api';
import type { DeleteOrderResult } from '../model/delete-order-result';
import type { Order } from '../model/order';
import type { OrdersApi } from '../ports/orders-api';

export interface DeleteOrdersCollectionOptions {
  readonly orders?: readonly Order[];
  readonly initialOrders?: readonly Order[];
  readonly setOrders?: (orders: Order[]) => void;
  readonly onOrdersChange?: (orders: Order[]) => void;
  readonly onChange?: (orders: Order[]) => void;
}

export interface UseDeleteOrderOptions extends DeleteOrdersCollectionOptions {
  readonly api?: OrdersApi | null;
  readonly ordersApi?: OrdersApi | null;
}

export interface UseDeleteOrderResult {
  remove(id: string): Promise<boolean>;
  isDeleting: boolean;
  error: string | null;
  orders: Order[];
  deletedOrderId: string | null;
}

export type DeleteOrdersCollectionSource =
  | readonly Order[]
  | Order
  | DeleteOrdersCollectionOptions
  | ((orders: Order[]) => void);

type OrdersApiSource = OrdersApi | UseDeleteOrderOptions | null;
type DeleteOrderMethod = (
  id: string,
) => Promise<DeleteOrderResult | void> | DeleteOrderResult | void;

const DELETE_METHOD_NAMES = [
  'deleteOrder',
  'removeOrder',
  'delete',
  'remove',
] as const;

const API_METHOD_NAMES = [
  'createOrder',
  'create',
  'listOrders',
  'list',
  'updateOrder',
  'update',
  'deleteOrder',
  'remove',
  'getHealth',
] as const;

let configuredOrdersApi: OrdersApi | null = null;
let exportedInstance: OrdersApi | null = null;

export function configureOrdersApi(api: OrdersApi | null): void {
  configuredOrdersApi = api;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    (typeof value === 'object' || typeof value === 'function') &&
    value !== null
  );
}

function isApiCandidate(value: unknown): value is OrdersApi {
  if (!isRecord(value)) {
    return false;
  }

  return API_METHOD_NAMES.some(
    (methodName) => typeof value[methodName] === 'function',
  );
}

function resolveExportedApi(): OrdersApi | null {
  const moduleExports = OrdersApiModule as unknown as Record<string, unknown>;
  const candidates: unknown[] = [
    moduleExports.ordersApi,
    moduleExports.OrdersApi,
    moduleExports.default,
    moduleExports.api,
    moduleExports.ordersApiClient,
  ];

  for (const candidate of candidates) {
    if (isApiCandidate(candidate)) {
      return candidate;
    }
  }

  for (const candidate of candidates) {
    if (typeof candidate !== 'function') {
      continue;
    }

    try {
      const instance = new (candidate as new () => unknown)();

      if (isApiCandidate(instance)) {
        exportedInstance = instance;
        return instance;
      }
    } catch {
      // El export no es una clase de cliente instanciable sin argumentos.
    }
  }

  if (exportedInstance !== null) {
    return exportedInstance;
  }

  const hasExportedOperations = API_METHOD_NAMES.some(
    (methodName) => typeof moduleExports[methodName] === 'function',
  );

  if (hasExportedOperations) {
    return moduleExports as unknown as OrdersApi;
  }

  const globalRecord = globalThis as Record<string, unknown>;
  const globalCandidate =
    globalRecord.__ORDERS_API__ ?? globalRecord.__ordersApi__;

  return isApiCandidate(globalCandidate) ? globalCandidate : null;
}

function isSourceOptions(
  source: OrdersApiSource | undefined,
): source is UseDeleteOrderOptions {
  if (!isRecord(source)) {
    return false;
  }

  return (
    'api' in source ||
    'ordersApi' in source ||
    'orders' in source ||
    'initialOrders' in source ||
    'setOrders' in source ||
    'onOrdersChange' in source ||
    'onChange' in source
  );
}

function resolveApi(source: OrdersApiSource | undefined): OrdersApi | null {
  if (isSourceOptions(source)) {
    return (
      source.api ??
      source.ordersApi ??
      configuredOrdersApi ??
      resolveExportedApi()
    );
  }

  return source ?? configuredOrdersApi ?? resolveExportedApi();
}

function findDeleteOrderMethod(api: OrdersApi): DeleteOrderMethod | null {
  const record = api as unknown as Record<string, unknown>;

  for (const methodName of DELETE_METHOD_NAMES) {
    const candidate = record[methodName];

    if (typeof candidate === 'function') {
      return candidate.bind(api) as DeleteOrderMethod;
    }
  }

  return null;
}

function isOrder(value: unknown): value is Order {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.orderId === 'string' && Array.isArray(value.items);
}

function isCollectionOptions(
  value: unknown,
): value is DeleteOrdersCollectionOptions {
  if (!isRecord(value) || Array.isArray(value) || isOrder(value)) {
    return false;
  }

  return (
    'orders' in value ||
    'initialOrders' in value ||
    'setOrders' in value ||
    'onOrdersChange' in value ||
    'onChange' in value
  );
}

function readCollectionOrders(
  collection: DeleteOrdersCollectionSource | null | undefined,
): Order[] | null {
  if (Array.isArray(collection)) {
    return [...collection];
  }

  if (isOrder(collection)) {
    return [collection];
  }

  if (isCollectionOptions(collection)) {
    const configuredOrders =
      collection.orders ?? collection.initialOrders;

    return configuredOrders === undefined
      ? []
      : [...configuredOrders];
  }

  return null;
}

function readInitialOrders(
  source: OrdersApiSource | undefined,
  collection: DeleteOrdersCollectionSource | null | undefined,
): Order[] {
  const collectionOrders = readCollectionOrders(collection);

  if (collectionOrders !== null) {
    return collectionOrders;
  }

  if (isSourceOptions(source)) {
    const sourceOrders = source.orders ?? source.initialOrders;

    if (sourceOrders !== undefined) {
      return [...sourceOrders];
    }
  }

  return [];
}

function wasDeletionRejected(
  result: DeleteOrderResult | void,
): boolean {
  if (!isRecord(result)) {
    return false;
  }

  return result.deleted === false;
}

function toErrorMessage(caught: unknown, fallback: string): string {
  if (caught instanceof Error && caught.message.trim().length > 0) {
    return caught.message;
  }

  if (typeof caught === 'string' && caught.trim().length > 0) {
    return caught.trim();
  }

  return fallback;
}

export function useDeleteOrder(
  source?: OrdersApiSource,
  collection?: DeleteOrdersCollectionSource | null,
  collectionChange?:
    | DeleteOrdersCollectionOptions
    | ((orders: Order[]) => void)
    | null,
): UseDeleteOrderResult {
  throw new Error('TODO(reto): useDeleteOrder');
}

export default useDeleteOrder;

// === ARCHIVO: client/src/features/orders/model/order-form.model.ts ===
import type { CreateOrderInput } from './create-order-input';
import { normalizeCreateOrderInput } from './create-order-input';
import type { Order, OrderStatus } from './order';
import type { OrderItemInput } from './order-item-input';
import { createOrderItemInput } from './order-item-input';
import type { UpdateOrderInput } from './update-order-input';
import { normalizeUpdateOrderInput } from './update-order-input';

/**
 * Valores crudos del formulario. Se mantienen como texto porque provienen de
 * controles de entrada y no deben acoplarse al contrato HTTP de órdenes.
 */
export interface OrderFormLineValues {
  productId: string;
  quantity: string;
  unitPrice: string;
}

export interface OrderFormValues {
  customerName: string;
  items: OrderFormLineValues[];
}

export interface OrderFormLineErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

export interface OrderFormErrors {
  customerName?: string;
  items?: string;
  itemErrors?: OrderFormLineErrors[];
}

export function createEmptyOrderFormLine(): OrderFormLineValues {
  return {
    productId: '',
    quantity: '1',
    unitPrice: '',
  };
}

export function createEmptyOrderFormValues(): OrderFormValues {
  return {
    customerName: '',
    items: [createEmptyOrderFormLine()],
  };
}

export function createOrderFormValuesFromOrder(
  order: Order,
): OrderFormValues {
  return {
    customerName: order.customerName,
    items: order.items.map((item) => ({
      productId: item.productId,
      quantity: String(item.quantity),
      unitPrice: String(item.unitPrice),
    })),
  };
}

function parseQuantity(rawValue: string): number {
  const trimmedValue = rawValue.trim();

  if (trimmedValue.length === 0) {
    return Number.NaN;
  }

  const parsedValue = Number(trimmedValue);

  return Number.isInteger(parsedValue) ? parsedValue : Number.NaN;
}

function parseUnitPrice(rawValue: string): number {
  const trimmedValue = rawValue.trim().replace(',', '.');

  if (trimmedValue.length === 0) {
    return Number.NaN;
  }

  const parsedValue = Number(trimmedValue);

  return Number.isFinite(parsedValue) ? parsedValue : Number.NaN;
}

export function toOrderItemInputs(
  values: OrderFormValues,
): OrderItemInput[] {
  return values.items.map((line) =>
    createOrderItemInput(
      line.productId.trim(),
      parseQuantity(line.quantity),
      parseUnitPrice(line.unitPrice),
    ),
  );
}

export function validateOrderFormValues(
  values: OrderFormValues,
): OrderFormErrors {
  const errors: OrderFormErrors = {};

  if (values.customerName.trim().length < 2) {
    errors.customerName =
      'El nombre del cliente debe tener al menos 2 caracteres.';
  }

  if (values.items.length === 0) {
    errors.items = 'La orden debe incluir al menos una línea.';
    return errors;
  }

  const itemErrors = values.items.map((line): OrderFormLineErrors => {
    const lineErrors: OrderFormLineErrors = {};

    if (line.productId.trim().length === 0) {
      lineErrors.productId = 'El identificador del producto es obligatorio.';
    }

    const quantity = parseQuantity(line.quantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
      lineErrors.quantity =
        'La cantidad debe ser un entero mayor o igual que 1.';
    }

    const unitPrice = parseUnitPrice(line.unitPrice);

    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      lineErrors.unitPrice = 'El precio unitario debe ser mayor que cero.';
    }

    return lineErrors;
  });

  const hasInvalidLines = itemErrors.some(
    (lineErrors) => Object.keys(lineErrors).length > 0,
  );

  if (hasInvalidLines) {
    errors.itemErrors = itemErrors;
  }

  return errors;
}

export function hasOrderFormErrors(errors: OrderFormErrors): boolean {
  if (errors.customerName !== undefined || errors.items !== undefined) {
    return true;
  }

  return (
    errors.itemErrors?.some(
      (lineErrors) => Object.keys(lineErrors).length > 0,
    ) ?? false
  );
}

export function toCreateOrderInput(
  values: OrderFormValues,
): CreateOrderInput {
  return normalizeCreateOrderInput({
    customerName: values.customerName,
    items: toOrderItemInputs(values),
  });
}

export function toUpdateOrderInput(
  values: OrderFormValues,
  status?: OrderStatus,
): UpdateOrderInput {
  const input: UpdateOrderInput = {
    customerName: values.customerName,
    items: toOrderItemInputs(values),
  };

  if (status !== undefined) {
    input.status = status;
  }

  return normalizeUpdateOrderInput(input);
}

// === ARCHIVO: client/src/features/orders/ports/orders-api.ts ===
import type { CreateOrderInput } from '../model/create-order-input';
import type { DeleteOrderResult } from '../model/delete-order-result';
import type { Order } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';

export type RuntimeStatusValue = 'READY' | 'NOT_READY';

export type RuntimeCheckStatus = 'UP' | 'DOWN';

export interface RuntimeCheck {
  name: string;
  status: RuntimeCheckStatus;
  detail?: string;
}

export interface RuntimeStatus {
  status: RuntimeStatusValue;
  checks: RuntimeCheck[];
  timestamp: string;
}

/**
 * Puerto de órdenes consumido por los hooks de la feature.
 *
 * Los adaptadores concretos implementan estas operaciones; los consumidores
 * solo conocen los tipos del dominio y no detalles de transporte ni de
 * persistencia.
 */
export interface OrdersApi {
  getHealth(): Promise<RuntimeStatus>;
  createOrder(input: CreateOrderInput): Promise<Order>;
  listOrders(): Promise<Order[]>;
  getOrder(orderId: string): Promise<Order>;
  updateOrder(orderId: string, input: UpdateOrderInput): Promise<Order>;
  deleteOrder(orderId: string): Promise<DeleteOrderResult>;
}

export type OrdersApiOperation = keyof OrdersApi;

export const ORDERS_API_OPERATIONS = [
  'getHealth',
  'createOrder',
  'listOrders',
  'getOrder',
  'updateOrder',
  'deleteOrder',
] as const satisfies readonly OrdersApiOperation[];

// === ARCHIVO: client/src/features/orders/adapters/orders-api-error.ts ===
export type OrdersApiErrorCode =
  | 'NETWORK_ERROR'
  | 'TIMEOUT'
  | 'UNEXPECTED_RESPONSE'
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'SERVER_ERROR'
  | 'UNKNOWN';

export interface OrdersApiErrorOptions {
  readonly code: OrdersApiErrorCode;
  readonly message?: string;
  readonly httpStatus?: number;
  readonly cause?: unknown;
}

const ORDERS_API_ERROR_CODES: readonly OrdersApiErrorCode[] = [
  'NETWORK_ERROR',
  'TIMEOUT',
  'UNEXPECTED_RESPONSE',
  'VALIDATION_ERROR',
  'NOT_FOUND',
  'CONFLICT',
  'UNAUTHORIZED',
  'FORBIDDEN',
  'SERVER_ERROR',
  'UNKNOWN',
];

const HTTP_STATUS_ERROR_CODES: Readonly<Record<number, OrdersApiErrorCode>> = {
  400: 'VALIDATION_ERROR',
  401: 'UNAUTHORIZED',
  403: 'FORBIDDEN',
  404: 'NOT_FOUND',
  409: 'CONFLICT',
  422: 'VALIDATION_ERROR',
};

const DEFAULT_ERROR_MESSAGES: Readonly<Record<OrdersApiErrorCode, string>> = {
  NETWORK_ERROR: 'No fue posible comunicarse con el servicio de órdenes.',
  TIMEOUT: 'El servicio de órdenes tardó demasiado en responder.',
  UNEXPECTED_RESPONSE:
    'El servicio de órdenes devolvió una respuesta inesperada.',
  VALIDATION_ERROR: 'La orden enviada no es válida.',
  NOT_FOUND: 'La orden solicitada no existe.',
  CONFLICT:
    'La orden cambió en el servidor. Recarga la información e inténtalo de nuevo.',
  UNAUTHORIZED: 'La sesión no está autorizada para operar órdenes.',
  FORBIDDEN: 'No tienes permisos para operar órdenes.',
  SERVER_ERROR: 'El servicio de órdenes no está disponible en este momento.',
  UNKNOWN: 'Ocurrió un error inesperado al operar la orden.',
};

function isOrdersApiErrorCode(value: string): value is OrdersApiErrorCode {
  return (ORDERS_API_ERROR_CODES as readonly string[]).includes(value);
}

export function resolveOrdersApiErrorCode(
  httpStatus: number,
): OrdersApiErrorCode {
  const knownCode = HTTP_STATUS_ERROR_CODES[httpStatus];

  if (knownCode !== undefined) {
    return knownCode;
  }

  if (httpStatus >= 500) {
    return 'SERVER_ERROR';
  }

  if (httpStatus >= 400) {
    return 'VALIDATION_ERROR';
  }

  return 'UNKNOWN';
}

function normalizeOrdersApiErrorOptions(
  first: OrdersApiErrorOptions | OrdersApiErrorCode | string,
  second?: string | number,
  third?: number,
): OrdersApiErrorOptions {
  if (typeof first !== 'string') {
    return first;
  }

  if (isOrdersApiErrorCode(first)) {
    return {
      code: first,
      message: typeof second === 'string' ? second : undefined,
      httpStatus: typeof third === 'number' ? third : undefined,
    };
  }

  const httpStatus = typeof second === 'number' ? second : undefined;

  return {
    code:
      httpStatus !== undefined
        ? resolveOrdersApiErrorCode(httpStatus)
        : 'UNKNOWN',
    message: first,
    httpStatus,
  };
}

/**
 * Error recuperable de la capa de acceso a órdenes.
 */
export class OrdersApiError extends Error {
  readonly code: OrdersApiErrorCode;
  readonly status: number | null;
  readonly httpStatus: number | null;
  readonly recoverable: boolean;
  readonly cause: unknown;

  constructor(options: OrdersApiErrorOptions);
  constructor(
    code: OrdersApiErrorCode,
    message?: string,
    httpStatus?: number,
  );
  constructor(message: string, httpStatus?: number);
  constructor(
    first: OrdersApiErrorOptions | OrdersApiErrorCode | string,
    second?: string | number,
    third?: number,
  ) {
    const options = normalizeOrdersApiErrorOptions(first, second, third);

    super(options.message ?? DEFAULT_ERROR_MESSAGES[options.code]);

    this.name = 'OrdersApiError';
    this.code = options.code;
    this.status = options.httpStatus ?? null;
    this.httpStatus = options.httpStatus ?? null;
    this.recoverable = true;
    this.cause = options.cause;

    Object.setPrototypeOf(this, OrdersApiError.prototype);
  }

  static fromHttpStatus(
    httpStatus: number,
    message?: string,
    cause?: unknown,
  ): OrdersApiError {
    return new OrdersApiError({
      code: resolveOrdersApiErrorCode(httpStatus),
      message,
      httpStatus,
      cause,
    });
  }

  static fromStatus(
    httpStatus: number,
    message?: string,
    cause?: unknown,
  ): OrdersApiError {
    return OrdersApiError.fromHttpStatus(httpStatus, message, cause);
  }

  static network(cause?: unknown): OrdersApiError {
    return new OrdersApiError({ code: 'NETWORK_ERROR', cause });
  }

  static timeout(timeoutMs: number, cause?: unknown): OrdersApiError {
    return new OrdersApiError({
      code: 'TIMEOUT',
      message: `El servicio de órdenes no respondió en ${timeoutMs} ms.`,
      cause,
    });
  }

  static unexpectedResponse(
    detail?: string,
    cause?: unknown,
  ): OrdersApiError {
    const message =
      detail !== undefined && detail.trim().length > 0
        ? `${DEFAULT_ERROR_MESSAGES.UNEXPECTED_RESPONSE} ${detail.trim()}`
        : undefined;

    return new OrdersApiError({
      code: 'UNEXPECTED_RESPONSE',
      message,
      cause,
    });
  }

  toUserMessage(): string {
    return this.message;
  }
}

export function isOrdersApiError(value: unknown): value is OrdersApiError {
  return value instanceof OrdersApiError;
}

export function toOrdersApiError(
  caught: unknown,
  fallbackMessage?: string,
): OrdersApiError {
  if (isOrdersApiError(caught)) {
    return caught;
  }

  if (caught instanceof Error) {
    const message =
      caught.message.trim().length > 0 ? caught.message : fallbackMessage;

    return new OrdersApiError({
      code: 'UNKNOWN',
      message,
      cause: caught,
    });
  }

  return new OrdersApiError({
    code: 'UNKNOWN',
    message: fallbackMessage,
    cause: caught,
  });
}

export function resolveOrdersApiErrorMessage(
  caught: unknown,
  fallbackMessage: string = DEFAULT_ERROR_MESSAGES.UNKNOWN,
): string {
  return toOrdersApiError(caught, fallbackMessage).message;
}

// === ARCHIVO: client/src/features/orders/adapters/http-orders-api.ts ===
import { API_BASE_URL } from '../../../config/api-config';
import type { CreateOrderInput } from '../model/create-order-input';
import {
  isDeleteOrderResult,
  type DeleteOrderResult,
} from '../model/delete-order-result';
import type { Order, OrderItem } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';
import type {
  OrdersApi,
  RuntimeCheck,
  RuntimeStatus,
} from '../ports/orders-api';
import { OrdersApiError } from './orders-api-error';

export type { RuntimeCheck, RuntimeStatus } from '../ports/orders-api';

export const DEFAULT_ORDERS_API_TIMEOUT_MS = 10_000;

const ORDER_STATUSES = ['PENDING', 'CONFIRMED', 'CANCELLED'] as const;

export interface HttpOrdersApiOptions {
  readonly baseUrl?: string;
  readonly timeoutMs?: number;
  readonly fetchImpl?: typeof fetch;
}

function joinUrl(baseUrl: string, path: string): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  return `${normalizedBase}${normalizedPath}`;
}

function normalizeTimeout(timeoutMs: number | undefined): number {
  if (
    timeoutMs === undefined ||
    !Number.isFinite(timeoutMs) ||
    timeoutMs <= 0
  ) {
    return DEFAULT_ORDERS_API_TIMEOUT_MS;
  }

  return Math.floor(timeoutMs);
}

function isAbortError(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as { name?: unknown }).name === 'AbortError'
  );
}

function isOrderStatus(value: unknown): boolean {
  return (
    typeof value === 'string' &&
    (ORDER_STATUSES as readonly string[]).includes(value)
  );
}

function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.productId === 'string' &&
    typeof candidate.quantity === 'number' &&
    Number.isFinite(candidate.quantity) &&
    typeof candidate.unitPrice === 'number' &&
    Number.isFinite(candidate.unitPrice)
  );
}

function isOrder(value: unknown): value is Order {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.orderId === 'string' &&
    typeof candidate.customerName === 'string' &&
    Array.isArray(candidate.items) &&
    candidate.items.every(isOrderItem) &&
    isOrderStatus(candidate.status) &&
    typeof candidate.total === 'number' &&
    Number.isFinite(candidate.total) &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

function isRuntimeCheck(value: unknown): value is RuntimeCheck {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.name === 'string' &&
    (candidate.status === 'UP' || candidate.status === 'DOWN') &&
    (candidate.detail === undefined || typeof candidate.detail === 'string')
  );
}

function isRuntimeStatus(value: unknown): value is RuntimeStatus {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    (candidate.status === 'READY' || candidate.status === 'NOT_READY') &&
    Array.isArray(candidate.checks) &&
    candidate.checks.every(isRuntimeCheck) &&
    typeof candidate.timestamp === 'string'
  );
}

function describeHttpStatus(status: number): string {
  switch (status) {
    case 400:
      return 'La solicitud enviada al servicio de órdenes no es válida.';
    case 401:
      return 'La sesión no está autorizada para gestionar órdenes.';
    case 403:
      return 'No tienes permisos para gestionar órdenes.';
    case 404:
      return 'La orden solicitada no existe o ya no está disponible.';
    case 409:
      return 'La operación entra en conflicto con el estado actual de la orden.';
    case 422:
      return 'Los datos de la orden no superaron la validación del servicio.';
    default:
      if (status >= 500) {
        return 'El servicio de órdenes no está disponible en este momento.';
      }

      return `El servicio de órdenes respondió con un estado inesperado (${status}).`;
  }
}

function extractServerMessage(payload: unknown): string | null {
  if (typeof payload !== 'object' || payload === null) {
    return null;
  }

  const candidate = payload as Record<string, unknown>;

  return typeof candidate.message === 'string' &&
    candidate.message.trim().length > 0
    ? candidate.message.trim()
    : null;
}

function createHttpError(
  status: number,
  payload: unknown,
  url: string,
): OrdersApiError {
  const serverMessage = extractServerMessage(payload);
  const message = serverMessage ?? describeHttpStatus(status);

  return OrdersApiError.fromHttpStatus(status, message, { url, body: payload });
}

function createInvalidResponseError(
  operation: string,
  payload: unknown,
): OrdersApiError {
  return OrdersApiError.unexpectedResponse(
    `El servicio de órdenes devolvió una respuesta inválida al ${operation}.`,
    payload,
  );
}

export class HttpOrdersApi implements OrdersApi {
  private readonly baseUrl: string;
  private readonly timeoutMs: number;
  private readonly fetchImpl: typeof fetch | undefined;

  constructor(options: HttpOrdersApiOptions = {}) {
    this.baseUrl = options.baseUrl ?? API_BASE_URL;
    this.timeoutMs = normalizeTimeout(options.timeoutMs);

    const runtimeFetch = globalThis.fetch;
    this.fetchImpl =
      options.fetchImpl ??
      (typeof runtimeFetch === 'function'
        ? runtimeFetch.bind(globalThis)
        : undefined);
  }

  async getHealth(): Promise<RuntimeStatus> {
    const payload = await this.request<unknown>('/health', { method: 'GET' });

    if (!isRuntimeStatus(payload)) {
      throw createInvalidResponseError('consultar el estado del servicio', payload);
    }

    return payload;
  }

  async listOrders(): Promise<Order[]> {
    const payload = await this.request<unknown>('/orders', { method: 'GET' });

    if (!Array.isArray(payload) || !payload.every(isOrder)) {
      throw createInvalidResponseError('listar las órdenes', payload);
    }

    return payload;
  }

  async getOrder(orderId: string): Promise<Order> {
    const payload = await this.request<unknown>(
      `/orders/${this.encodeOrderId(orderId)}`,
      { method: 'GET' },
    );

    if (!isOrder(payload)) {
      throw createInvalidResponseError('consultar la orden', payload);
    }

    return payload;
  }

  async createOrder(input: CreateOrderInput): Promise<Order> {
    const payload = await this.request<unknown>('/orders', {
      method: 'POST',
      body: JSON.stringify(input),
    });

    if (!isOrder(payload)) {
      throw createInvalidResponseError('crear la orden', payload);
    }

    return payload;
  }

  async updateOrder(
    orderId: string,
    input: UpdateOrderInput,
  ): Promise<Order> {
    const payload = await this.request<unknown>(
      `/orders/${this.encodeOrderId(orderId)}`,
      {
        method: 'PUT',
        body: JSON.stringify(input),
      },
    );

    if (!isOrder(payload)) {
      throw createInvalidResponseError('actualizar la orden', payload);
    }

    return payload;
  }

  async deleteOrder(orderId: string): Promise<DeleteOrderResult> {
    const payload = await this.request<unknown>(
      `/orders/${this.encodeOrderId(orderId)}`,
      { method: 'DELETE' },
    );

    if (payload === undefined) {
      return { orderId, deleted: true };
    }

    if (!isDeleteOrderResult(payload)) {
      throw createInvalidResponseError('eliminar la orden', payload);
    }

    return payload;
  }

  private encodeOrderId(orderId: string): string {
    const trimmedOrderId = orderId.trim();

    if (trimmedOrderId.length === 0) {
      throw new OrdersApiError('El identificador de la orden es obligatorio.', 400);
    }

    return encodeURIComponent(trimmedOrderId);
  }

  private async request<TResponse>(
    path: string,
    init: RequestInit,
  ): Promise<TResponse> {
    const url = joinUrl(this.baseUrl, path);

    if (this.fetchImpl === undefined) {
      throw new OrdersApiError(
        'Este entorno no dispone de un cliente HTTP para contactar el servicio de órdenes.',
      );
    }

    const controller = new AbortController();
    const timeoutId: ReturnType<typeof setTimeout> = setTimeout(
      () => controller.abort(),
      this.timeoutMs,
    );
    const headers: Record<string, string> = {
      Accept: 'application/json',
    };

    if (init.body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }

    let response: Response;

    try {
      response = await this.fetchImpl(url, {
        ...init,
        headers,
        signal: controller.signal,
      });
    } catch (error) {
      throw this.toTransportError(error, url);
    } finally {
      clearTimeout(timeoutId);
    }

    const payload = await this.readPayload(response, url);

    if (!response.ok) {
      throw createHttpError(response.status, payload, url);
    }

    return payload as TResponse;
  }

  private async readPayload(
    response: Response,
    url: string,
  ): Promise<unknown> {
    let rawBody: string;

    try {
      rawBody = await response.text();
    } catch (error) {
      throw this.toTransportError(error, url);
    }

    if (rawBody.trim().length === 0) {
      return undefined;
    }

    try {
      return JSON.parse(rawBody) as unknown;
    } catch {
      if (response.ok) {
        throw OrdersApiError.unexpectedResponse(
          'El servicio de órdenes devolvió una respuesta que no es JSON válido.',
          { url, body: rawBody },
        );
      }

      return rawBody;
    }
  }

  private toTransportError(error: unknown, url: string): OrdersApiError {
    if (isAbortError(error)) {
      return OrdersApiError.timeout(this.timeoutMs, { url, cause: error });
    }

    if (error instanceof TypeError) {
      return OrdersApiError.network({ url, cause: error });
    }

    return OrdersApiError.network({ url, cause: error });
  }
}

export function createHttpOrdersApi(
  options?: HttpOrdersApiOptions,
): OrdersApi {
  return new HttpOrdersApi(options);
}

export const httpOrdersApi = new HttpOrdersApi();
export const ordersApi = httpOrdersApi;

export default httpOrdersApi;

// === ARCHIVO: client/src/features/orders/utils/order-form.utils.ts ===
import type { CreateOrderInput } from '../model/create-order-input';
import { normalizeCreateOrderInput } from '../model/create-order-input';
import type {
  OrderFormErrors,
  OrderFormValues,
} from '../model/order-form.model';
import type { OrderItemInput } from '../model/order-item-input';
import { normalizeOrderItemInput } from '../model/order-item-input';
import type { Order, OrderStatus } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';
import { normalizeUpdateOrderInput } from '../model/update-order-input';

/**
 * Representación editable de una línea: los campos numéricos se conservan como
 * texto para permitir estados intermedios válidos en un input controlado.
 */
export interface OrderItemFormDraft {
  productId: string;
  quantity: string;
  unitPrice: string;
}

export interface OrderFormDraft {
  customerName: string;
  items: OrderItemFormDraft[];
  status: OrderStatus;
}

export interface OrderItemFormFieldErrors {
  productId?: string;
  quantity?: string;
  unitPrice?: string;
}

export interface OrderFormFieldErrors {
  customerName?: string;
  items?: string;
  status?: string;
  itemErrors?: OrderItemFormFieldErrors[];
}

export interface CreateEmptyOrderFormOptions {
  readonly status?: OrderStatus;
  readonly withEmptyItem?: boolean;
}

export const DEFAULT_ORDER_FORM_STATUS: OrderStatus = 'PENDING';

export const ORDER_FORM_STATUS_OPTIONS = [
  'PENDING',
  'CONFIRMED',
  'CANCELLED',
] as const satisfies readonly OrderStatus[];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isOrderStatusValue(value: unknown): value is OrderStatus {
  return (
    typeof value === 'string' &&
    (ORDER_FORM_STATUS_OPTIONS as readonly string[]).includes(value)
  );
}

function readText(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  return '';
}

function readItemDraft(value: unknown): OrderItemFormDraft {
  const record = isRecord(value) ? value : {};

  return {
    productId: readText(record.productId),
    quantity: readText(record.quantity),
    unitPrice: readText(record.unitPrice),
  };
}

function readOrderFormDraft(values: OrderFormValues): OrderFormDraft {
  const record = (values ?? {}) as unknown as Record<string, unknown>;
  const rawItems = Array.isArray(record.items) ? record.items : [];
  const rawStatus = record.status;

  return {
    customerName: readText(record.customerName),
    items: rawItems.map((item) => readItemDraft(item)),
    status: isOrderStatusValue(rawStatus)
      ? rawStatus
      : DEFAULT_ORDER_FORM_STATUS,
  };
}

function toFormValues(draft: OrderFormDraft): OrderFormValues {
  return draft as unknown as OrderFormValues;
}

function writeFormValues(
  source: OrderFormValues,
  draft: OrderFormDraft,
): OrderFormValues {
  const sourceRecord = (source ?? {}) as unknown as Record<string, unknown>;

  return {
    ...sourceRecord,
    customerName: draft.customerName,
    items: draft.items,
    status: draft.status,
  } as unknown as OrderFormValues;
}

function parseNumericField(rawValue: string): number {
  const trimmed = rawValue.trim();

  if (trimmed.length === 0) {
    return Number.NaN;
  }

  return Number(trimmed.replace(',', '.'));
}

function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function formatNumberForInput(value: number): string {
  if (!Number.isFinite(value)) {
    return '';
  }

  return String(roundMoney(value));
}

function hasItemErrors(errors: OrderItemFormFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

function toOrderItemInput(value: unknown): OrderItemInput {
  const draft = readItemDraft(value);

  return normalizeOrderItemInput({
    productId: draft.productId,
    quantity: parseNumericField(draft.quantity),
    unitPrice: parseNumericField(draft.unitPrice),
  });
}

function validateItemDraft(value: unknown): OrderItemFormFieldErrors {
  const draft = readItemDraft(value);
  const errors: OrderItemFormFieldErrors = {};
  const quantityText = draft.quantity.trim();
  const unitPriceText = draft.unitPrice.trim();

  if (draft.productId.trim().length === 0) {
    errors.productId = 'El identificador del producto es obligatorio.';
  }

  if (quantityText.length === 0) {
    errors.quantity = 'La cantidad es obligatoria.';
  } else {
    const quantity = parseNumericField(quantityText);

    if (!Number.isInteger(quantity) || quantity < 1) {
      errors.quantity = 'La cantidad debe ser un entero mayor o igual que 1.';
    }
  }

  if (unitPriceText.length === 0) {
    errors.unitPrice = 'El precio unitario es obligatorio.';
  } else {
    const unitPrice = parseNumericField(unitPriceText);

    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      errors.unitPrice = 'El precio unitario debe ser mayor que cero.';
    }
  }

  return errors;
}

function areItemsEqualToOrder(
  items: OrderItemInput[],
  order: Order,
): boolean {
  if (items.length !== order.items.length) {
    return false;
  }

  return items.every((item, index) => {
    const orderItem = order.items[index];

    return (
      item.productId === orderItem.productId.trim() &&
      item.quantity === orderItem.quantity &&
      roundMoney(item.unitPrice) === roundMoney(orderItem.unitPrice)
    );
  });
}

export function createEmptyOrderItemDraft(): OrderItemFormDraft {
  return {
    productId: '',
    quantity: '1',
    unitPrice: '',
  };
}

export function createEmptyOrderFormValues(
  statusOrOptions: OrderStatus | CreateEmptyOrderFormOptions = {},
): OrderFormValues {
  const options: CreateEmptyOrderFormOptions =
    typeof statusOrOptions === 'string'
      ? { status: statusOrOptions }
      : statusOrOptions;
  const status = isOrderStatusValue(options.status)
    ? options.status
    : DEFAULT_ORDER_FORM_STATUS;
  const items = options.withEmptyItem === true
    ? [createEmptyOrderItemDraft()]
    : [];

  return toFormValues({
    customerName: '',
    items,
    status,
  });
}

export function createOrderFormValuesFromOrder(
  order: Order,
): OrderFormValues {
  if (!isRecord(order)) {
    return createEmptyOrderFormValues();
  }

  const items = Array.isArray(order.items)
    ? order.items.map((item) => ({
        productId: readText(item.productId),
        quantity: formatNumberForInput(item.quantity),
        unitPrice: formatNumberForInput(item.unitPrice),
      }))
    : [];

  return {
    orderId: order.orderId,
    customerName: readText(order.customerName),
    items,
    status: isOrderStatusValue(order.status)
      ? order.status
      : DEFAULT_ORDER_FORM_STATUS,
  } as unknown as OrderFormValues;
}

export function addOrderItemFormValue(
  values: OrderFormValues,
  item: Partial<Record<keyof OrderItemFormDraft, unknown>> = {},
): OrderFormValues {
  const draft = readOrderFormDraft(values);
  const emptyItem = createEmptyOrderItemDraft();

  draft.items = [
    ...draft.items,
    {
      productId: readText(item.productId ?? emptyItem.productId),
      quantity: readText(item.quantity ?? emptyItem.quantity),
      unitPrice: readText(item.unitPrice ?? emptyItem.unitPrice),
    },
  ];

  return writeFormValues(values, draft);
}

export function updateOrderItemFormValue(
  values: OrderFormValues,
  index: number,
  patch: Partial<Record<keyof OrderItemFormDraft, unknown>>,
): OrderFormValues {
  const draft = readOrderFormDraft(values);

  if (!Number.isInteger(index) || index < 0 || index >= draft.items.length) {
    return values;
  }

  draft.items = draft.items.map((item, itemIndex) => {
    if (itemIndex !== index) {
      return item;
    }

    return {
      productId:
        patch.productId === undefined
          ? item.productId
          : readText(patch.productId),
      quantity:
        patch.quantity === undefined ? item.quantity : readText(patch.quantity),
      unitPrice:
        patch.unitPrice === undefined
          ? item.unitPrice
          : readText(patch.unitPrice),
    };
  });

  return writeFormValues(values, draft);
}

export function removeOrderItemFormValue(
  values: OrderFormValues,
  index: number,
): OrderFormValues {
  const draft = readOrderFormDraft(values);

  if (!Number.isInteger(index) || index < 0 || index >= draft.items.length) {
    return values;
  }

  draft.items = draft.items.filter((_, itemIndex) => itemIndex !== index);

  return writeFormValues(values, draft);
}

export function setOrderFormStatus(
  values: OrderFormValues,
  status: OrderStatus,
): OrderFormValues {
  const draft = readOrderFormDraft(values);

  draft.status = isOrderStatusValue(status)
    ? status
    : DEFAULT_ORDER_FORM_STATUS;

  return writeFormValues(values, draft);
}

export function validateOrderFormValues(
  values: OrderFormValues,
): OrderFormErrors {
  const draft = readOrderFormDraft(values);
  const errors: OrderFormFieldErrors = {};
  const customerName = draft.customerName.trim();

  if (customerName.length === 0) {
    errors.customerName = 'El nombre del cliente es obligatorio.';
  } else if (customerName.length < 2) {
    errors.customerName =
      'El nombre del cliente debe tener al menos 2 caracteres.';
  }

  if (draft.items.length === 0) {
    errors.items = 'La orden debe incluir al menos una línea.';
  }

  const itemErrors = draft.items.map((item) => validateItemDraft(item));

  if (itemErrors.some((itemError) => hasItemErrors(itemError))) {
    errors.itemErrors = itemErrors;
  }

  const rawStatus = (values as unknown as Record<string, unknown>).status;

  if (rawStatus !== undefined && !isOrderStatusValue(rawStatus)) {
    errors.status = 'El estado de la orden no es válido.';
  }

  return errors as unknown as OrderFormErrors;
}

export function hasOrderFormErrors(errors: OrderFormErrors): boolean {
  if (!isRecord(errors)) {
    return false;
  }

  return Object.values(errors).some((value) => {
    if (Array.isArray(value)) {
      return value.some(
        (entry) => isRecord(entry) && Object.keys(entry).length > 0,
      );
    }

    return value !== undefined && value !== null && value !== '';
  });
}

export function isOrderFormSubmittable(values: OrderFormValues): boolean {
  return !hasOrderFormErrors(validateOrderFormValues(values));
}

export function calculateOrderFormTotal(values: OrderFormValues): number {
  const draft = readOrderFormDraft(values);

  const total = draft.items.reduce((accumulator, item) => {
    const quantity = parseNumericField(item.quantity);
    const unitPrice = parseNumericField(item.unitPrice);

    if (
      !Number.isFinite(quantity) ||
      !Number.isFinite(unitPrice) ||
      quantity <= 0 ||
      unitPrice <= 0
    ) {
      return accumulator;
    }

    return accumulator + quantity * unitPrice;
  }, 0);

  return roundMoney(total);
}

export function toCreateOrderInput(
  values: OrderFormValues,
): CreateOrderInput {
  const draft = readOrderFormDraft(values);

  return normalizeCreateOrderInput({
    customerName: draft.customerName,
    items: draft.items.map((item) => toOrderItemInput(item)),
  });
}

export function toUpdateOrderInput(
  values: OrderFormValues,
  currentOrder?: Order | null,
): UpdateOrderInput {
  const draft = readOrderFormDraft(values);
  const input: UpdateOrderInput = {
    customerName: draft.customerName,
    items: draft.items.map((item) => toOrderItemInput(item)),
    status: draft.status,
  };

  if (!isRecord(currentOrder)) {
    return normalizeUpdateOrderInput(input);
  }

  const changes: UpdateOrderInput = {};

  if (draft.customerName.trim() !== currentOrder.customerName.trim()) {
    changes.customerName = input.customerName;
  }

  if (
    input.items !== undefined &&
    !areItemsEqualToOrder(input.items, currentOrder)
  ) {
    changes.items = input.items;
  }

  if (draft.status !== currentOrder.status) {
    changes.status = input.status;
  }

  return normalizeUpdateOrderInput(changes);
}

// Alias explícitos para mantener una única implementación de cada conversión.
export const createInitialOrderFormValues = createEmptyOrderFormValues;
export const mapOrderToFormValues = createOrderFormValuesFromOrder;
export const orderToFormValues = createOrderFormValuesFromOrder;
export const validateOrderForm = validateOrderFormValues;
export const buildCreateOrderInput = toCreateOrderInput;
export const mapOrderFormToCreateOrderInput = toCreateOrderInput;
export const buildUpdateOrderInput = toUpdateOrderInput;
export const mapOrderFormToUpdateOrderInput = toUpdateOrderInput;
export const getOrderFormTotal = calculateOrderFormTotal;

// === ARCHIVO: client/src/features/orders/components/OrderStatusBadge.tsx ===
import type { OrderStatus } from '../model/order';

export interface OrderStatusBadgeProps {
  readonly status: OrderStatus | string;
  readonly className?: string;
}

const STATUS_LABELS: Readonly<Record<string, string>> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  CANCELLED: 'Cancelada',
};

const STATUS_CLASS_NAMES: Readonly<Record<string, string>> = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
};

function normalizeStatus(status: OrderStatus | string): string {
  return String(status).trim().toUpperCase();
}

export function OrderStatusBadge({
  status,
  className,
}: OrderStatusBadgeProps) {
  const normalizedStatus = normalizeStatus(status);
  const label = STATUS_LABELS[normalizedStatus] ?? normalizedStatus;
  const statusClassName =
    STATUS_CLASS_NAMES[normalizedStatus] ?? 'unknown';
  const classes = [
    'order-status-badge',
    `order-status-badge--${statusClassName}`,
    className,
  ]
    .filter((value): value is string => Boolean(value))
    .join(' ');

  return (
    <span
      className={classes}
      data-status={normalizedStatus}
      role="status"
      aria-label={`Estado de la orden: ${label}`}
    >
      {label}
    </span>
  );
}

export default OrderStatusBadge;

// === ARCHIVO: client/src/features/orders/components/OrdersTable.tsx ===
import type { Order } from '../model/order';
import { OrderStatusBadge } from './OrderStatusBadge';

export type OrderActionCallback = (...args: any[]) => unknown;

export interface OrdersTableProps {
  readonly orders?: readonly Order[];
  readonly items?: readonly Order[];
  readonly isLoading?: boolean;
  readonly loading?: boolean;
  readonly error?: string | null;
  readonly emptyMessage?: string;
  readonly selectedOrderId?: string | null;
  readonly deletingOrderId?: string | null;
  readonly isDeleting?: boolean;
  readonly pendingDeleteOrderId?: string | null;
  readonly isActionInProgress?: boolean;
  readonly actionError?: string | null;
  readonly onView?: OrderActionCallback;
  readonly onViewOrder?: OrderActionCallback;
  readonly onViewDetails?: OrderActionCallback;
  readonly onSelect?: OrderActionCallback;
  readonly onEdit?: OrderActionCallback;
  readonly onEditOrder?: OrderActionCallback;
  readonly onDelete?: OrderActionCallback;
  readonly onDeleteOrder?: OrderActionCallback;
  readonly onRemove?: OrderActionCallback;
  readonly onConfirmDelete?: OrderActionCallback;
  readonly onCancelDelete?: () => void;
  readonly formatTotal?: (value: number, order: Order) => string;
  readonly caption?: string;
  readonly className?: string;
}

function formatCurrency(value: number): string {
  const safeValue = Number.isFinite(value) ? value : 0;

  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safeValue);
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value || 'Sin fecha';
  }

  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function countUnits(order: Order): number {
  return order.items.reduce(
    (total, item) => total + (Number.isFinite(item.quantity) ? item.quantity : 0),
    0,
  );
}

export function OrdersTable({
  orders,
  items,
  isLoading = false,
  loading = false,
  error = null,
  emptyMessage = 'Todavía no hay órdenes registradas.',
  selectedOrderId = null,
  deletingOrderId = null,
  isDeleting = false,
  pendingDeleteOrderId = null,
  isActionInProgress = false,
  actionError = null,
  onView,
  onViewOrder,
  onViewDetails,
  onSelect,
  onEdit,
  onEditOrder,
  onDelete,
  onDeleteOrder,
  onRemove,
  onConfirmDelete,
  onCancelDelete,
  formatTotal,
  caption = 'Listado de órdenes',
  className,
}: OrdersTableProps) {
  const orderList = orders ?? items ?? [];
  const showLoading = isLoading || loading;
  const viewHandler = onView ?? onViewOrder ?? onViewDetails ?? onSelect;
  const editHandler = onEdit ?? onEditOrder;
  const deleteHandler = onDelete ?? onDeleteOrder ?? onRemove;
  const hasActions = Boolean(viewHandler || editHandler || deleteHandler);
  const columnCount = hasActions ? 7 : 6;
  const pendingOrder =
    pendingDeleteOrderId === null
      ? null
      : orderList.find((order) => order.orderId === pendingDeleteOrderId) ?? null;
  const classes = ['orders-table', className]
    .filter((value): value is string => Boolean(value))
    .join(' ');

  function handleView(order: Order): void {
    viewHandler?.(order);
  }

  function handleEdit(order: Order): void {
    editHandler?.(order);
  }

  function requestDelete(order: Order): void {
    deleteHandler?.(order);
  }

  function confirmDelete(): void {
    if (isActionInProgress) {
      return;
    }

    onConfirmDelete?.();
  }

  function cancelDelete(): void {
    if (isActionInProgress) {
      return;
    }

    onCancelDelete?.();
  }

  return (
    <section className={classes} aria-label="Órdenes registradas">
      {error ? (
        <div className="orders-table__error" role="alert">
          {error}
        </div>
      ) : null}

      {showLoading ? (
        <p className="orders-table__loading" role="status" aria-live="polite">
          Cargando órdenes…
        </p>
      ) : null}

      {pendingOrder ? (
        <div
          className="orders-table__confirmation"
          role="alertdialog"
          aria-labelledby="orders-delete-confirmation-title"
          aria-describedby="orders-delete-confirmation-description"
        >
          <h3 id="orders-delete-confirmation-title">Confirmar eliminación</h3>
          <p id="orders-delete-confirmation-description">
            ¿Deseas eliminar la orden {pendingOrder.orderId} de{' '}
            {pendingOrder.customerName}? Esta acción no se puede deshacer.
          </p>
          {actionError ? (
            <p className="orders-table__action-error" role="alert">
              {actionError}
            </p>
          ) : null}
          <div className="orders-table__confirmation-actions">
            <button
              type="button"
              className="orders-table__button orders-table__button--danger"
              onClick={confirmDelete}
              disabled={isActionInProgress}
              autoFocus
            >
              {isActionInProgress ? 'Eliminando…' : 'Sí, eliminar'}
            </button>
            <button
              type="button"
              className="orders-table__button"
              onClick={cancelDelete}
              disabled={isActionInProgress}
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : null}

      <div className="orders-table__scroll">
        <table className="orders-table__table">
          <caption className="orders-table__caption">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">Orden</th>
              <th scope="col">Cliente</th>
              <th scope="col">Líneas</th>
              <th scope="col">Total</th>
              <th scope="col">Estado</th>
              <th scope="col">Actualización</th>
              {hasActions ? <th scope="col">Acciones</th> : null}
            </tr>
          </thead>
          <tbody>
            {!showLoading && orderList.length === 0 ? (
              <tr>
                <td
                  className="orders-table__empty"
                  colSpan={columnCount}
                  role="status"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : null}

            {orderList.map((order) => {
              const rowIsDeleting =
                (isActionInProgress && pendingDeleteOrderId === order.orderId) ||
                (isDeleting && deletingOrderId === order.orderId);
              const isSelected = selectedOrderId === order.orderId;
              const rowClassName = [
                'orders-table__row',
                isSelected ? 'orders-table__row--selected' : '',
                rowIsDeleting ? 'orders-table__row--pending' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <tr
                  key={order.orderId}
                  className={rowClassName}
                  data-order-id={order.orderId}
                  data-selected={isSelected ? 'true' : undefined}
                  aria-busy={rowIsDeleting}
                >
                  <th scope="row" className="orders-table__order-id" data-label="Orden">
                    {order.orderId}
                  </th>
                  <td data-label="Cliente">{order.customerName}</td>
                  <td data-label="Líneas">
                    <span>
                      {order.items.length}{' '}
                      {order.items.length === 1 ? 'línea' : 'líneas'}
                    </span>
                    <span className="orders-table__units">
                      {countUnits(order)} unidades
                    </span>
                  </td>
                  <td data-label="Total">
                    {formatTotal
                      ? formatTotal(order.total, order)
                      : formatCurrency(order.total)}
                  </td>
                  <td data-label="Estado">
                    <OrderStatusBadge status={order.status} />
                  </td>
                  <td data-label="Actualización">
                    <time dateTime={order.updatedAt}>
                      {formatDate(order.updatedAt)}
                    </time>
                  </td>
                  {hasActions ? (
                    <td data-label="Acciones">
                      <div className="orders-table__actions">
                        {viewHandler ? (
                          <button
                            type="button"
                            className="orders-table__button"
                            onClick={() => handleView(order)}
                            aria-label={`Ver detalle de la orden ${order.orderId}`}
                            disabled={rowIsDeleting}
                          >
                            Ver detalle
                          </button>
                        ) : null}
                        {editHandler ? (
                          <button
                            type="button"
                            className="orders-table__button"
                            onClick={() => handleEdit(order)}
                            aria-label={`Editar la orden ${order.orderId}`}
                            disabled={rowIsDeleting}
                          >
                            Editar
                          </button>
                        ) : null}
                        {deleteHandler ? (
                          <button
                            type="button"
                            className="orders-table__button orders-table__button--danger"
                            onClick={() => requestDelete(order)}
                            aria-label={`Eliminar la orden ${order.orderId}`}
                            disabled={isDeleting || isActionInProgress}
                          >
                            {rowIsDeleting ? 'Eliminando…' : 'Eliminar'}
                          </button>
                        ) : null}
                      </div>
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default OrdersTable;

// === ARCHIVO: client/src/features/orders/components/OrderForm.tsx ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactElement,
} from 'react';
import type { Order, OrderStatus } from '../model/order';
import type { CreateOrderInput } from '../model/create-order-input';
import {
  hasCreateOrderInputErrors,
  normalizeCreateOrderInput,
  validateCreateOrderInput,
} from '../model/create-order-input';
import type { CreateOrderInputErrors } from '../model/create-order-input';
import type { UpdateOrderInput } from '../model/update-order-input';
import {
  hasUpdateOrderInputErrors,
  normalizeUpdateOrderInput,
  validateUpdateOrderInput,
} from '../model/update-order-input';
import type { UpdateOrderInputErrors } from '../model/update-order-input';
import type {
  OrderFormLineErrors,
  OrderFormValues,
} from '../model/order-form.model';

export type OrderFormMode = 'create' | 'edit' | 'update';
export type OrderFormCallback = (...args: any[]) => unknown;

export interface OrderFormProps {
  readonly mode?: OrderFormMode;
  readonly isEditing?: boolean;
  readonly order?: Order | null;
  readonly initialOrder?: Order | null;
  readonly orderId?: string;
  readonly initialValues?: OrderFormValues | Order | CreateOrderInput | null;
  readonly isSubmitting?: boolean;
  readonly isSaving?: boolean;
  readonly isPending?: boolean;
  readonly disabled?: boolean;
  readonly error?: string | null;
  readonly submitError?: string | null;
  readonly onSubmit?: OrderFormCallback;
  readonly onSubmitOrder?: OrderFormCallback;
  readonly onCreate?: OrderFormCallback;
  readonly onCreateOrder?: OrderFormCallback;
  readonly onUpdate?: OrderFormCallback;
  readonly onUpdateOrder?: OrderFormCallback;
  readonly onSave?: OrderFormCallback;
  readonly onSuccess?: OrderFormCallback;
  readonly onSaved?: OrderFormCallback;
  readonly onCancel?: () => void;
  readonly submitLabel?: string;
  readonly title?: string;
  readonly showStatus?: boolean;
  readonly className?: string;
}

interface OrderLineState {
  productId: string;
  quantity: string;
  unitPrice: string;
}

interface OrderFormState {
  customerName: string;
  items: OrderLineState[];
  status: OrderStatus;
}

interface NormalizedFormErrors {
  customerName?: string;
  items?: string;
  status?: string;
  itemErrors: OrderFormLineErrors[];
}

type OrderInputItem = CreateOrderInput['items'][number];
type EditableLineField = keyof OrderLineState;

const ORDER_STATUS_OPTIONS: ReadonlyArray<{ value: OrderStatus; label: string }> = [
  { value: 'PENDING', label: 'Pendiente' },
  { value: 'CONFIRMED', label: 'Confirmada' },
  { value: 'CANCELLED', label: 'Cancelada' },
];

const CUSTOMER_NAME_ERROR = 'El nombre del cliente debe tener al menos 2 caracteres.';
const PRODUCT_ID_ERROR = 'El identificador del producto es obligatorio.';
const QUANTITY_ERROR = 'La cantidad debe ser un entero mayor o igual que 1.';
const UNIT_PRICE_ERROR = 'El precio unitario debe ser mayor que cero.';

function createEmptyLine(): OrderLineState {
  return { productId: '', quantity: '1', unitPrice: '' };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isOrderStatus(value: unknown): value is OrderStatus {
  return value === 'PENDING' || value === 'CONFIRMED' || value === 'CANCELLED';
}

function readStatus(value: unknown): OrderStatus {
  return isOrderStatus(value) ? value : 'PENDING';
}

function toInputString(value: unknown, fallback: string): string {
  if (typeof value === 'string') {
    return value;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  return fallback;
}

function mapUnknownItems(value: unknown): OrderLineState[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item) => {
    const record = isRecord(item) ? item : {};

    return {
      productId: typeof record.productId === 'string' ? record.productId : '',
      quantity: toInputString(record.quantity, '1'),
      unitPrice: toInputString(record.unitPrice, ''),
    };
  });
}

function buildStateFromOrder(order: Order): OrderFormState {
  return {
    customerName: order.customerName,
    items: mapUnknownItems(order.items),
    status: readStatus(order.status),
  };
}

function buildStateFromInitialValues(
  initialValues: OrderFormValues | Order | CreateOrderInput,
  isEditing: boolean,
): OrderFormState {
  const record = initialValues as unknown as Record<string, unknown>;
  const items = mapUnknownItems(record.items);
  const hasSourceItems = Array.isArray(record.items);

  let resolvedItems: OrderLineState[];

  if (items.length > 0) {
    resolvedItems = items;
  } else if (hasSourceItems && isEditing) {
    resolvedItems = [];
  } else {
    resolvedItems = [createEmptyLine()];
  }

  return {
    customerName: typeof record.customerName === 'string' ? record.customerName : '',
    items: resolvedItems,
    status: readStatus(record.status),
  };
}

function buildInitialFormState(
  order: Order | null,
  initialValues: OrderFormValues | Order | CreateOrderInput | null,
  isEditing: boolean,
): OrderFormState {
  if (order !== null) {
    return buildStateFromOrder(order);
  }

  if (initialValues !== null) {
    return buildStateFromInitialValues(initialValues, isEditing);
  }

  return {
    customerName: '',
    items: [createEmptyLine()],
    status: 'PENDING',
  };
}

function createResetSignature(
  order: Order | null,
  initialValues: OrderFormValues | Order | CreateOrderInput | null,
  isEditing: boolean,
): string {
  try {
    return JSON.stringify({ order, initialValues, isEditing });
  } catch {
    return [isEditing ? 'edit' : 'create', order?.orderId ?? '', order?.updatedAt ?? ''].join('|');
  }
}

function parseNumericInput(value: string): number {
  const normalizedValue = value.trim().replace(',', '.');

  if (normalizedValue.length === 0) {
    return Number.NaN;
  }

  const parsedValue = Number(normalizedValue);

  return Number.isFinite(parsedValue) ? parsedValue : Number.NaN;
}

function buildOrderItemInputs(items: readonly OrderLineState[]): OrderInputItem[] {
  return items.map((item) => ({
    productId: item.productId,
    quantity: parseNumericInput(item.quantity),
    unitPrice: parseNumericInput(item.unitPrice),
  }));
}

function normalizeItemErrors(
  source: readonly OrderFormLineErrors[] | undefined,
  lineCount: number,
): OrderFormLineErrors[] {
  const normalized: OrderFormLineErrors[] = Array.from({ length: lineCount }, () => ({}));

  if (source === undefined) {
    return normalized;
  }

  const limit = Math.min(lineCount, source.length);

  for (let index = 0; index < limit; index += 1) {
    const sourceErrors = source[index];

    if (sourceErrors === undefined) {
      continue;
    }

    const targetErrors: OrderFormLineErrors = {};

    if (sourceErrors.productId !== undefined) {
      targetErrors.productId = sourceErrors.productId;
    }

    if (sourceErrors.quantity !== undefined) {
      targetErrors.quantity = sourceErrors.quantity;
    }

    if (sourceErrors.unitPrice !== undefined) {
      targetErrors.unitPrice = sourceErrors.unitPrice;
    }

    normalized[index] = targetErrors;
  }

  return normalized;
}

function normalizeValidationErrors(
  source: CreateOrderInputErrors | UpdateOrderInputErrors,
  lineCount: number,
): NormalizedFormErrors {
  return {
    customerName: source.customerName,
    items: source.items,
    status: 'status' in source && typeof source.status === 'string' ? source.status : undefined,
    itemErrors: normalizeItemErrors(source.itemErrors, lineCount),
  };
}

function updateItemErrors(
  current: NormalizedFormErrors,
  index: number,
  field: keyof OrderFormLineErrors,
  message: string | undefined,
): NormalizedFormErrors {
  const nextLength = Math.max(current.itemErrors.length, index + 1);
  const itemErrors: OrderFormLineErrors[] = Array.from(
    { length: nextLength },
    (_, lineIndex) => ({ ...(current.itemErrors[lineIndex] ?? {}) }),
  );
  const nextLineErrors: OrderFormLineErrors = { ...(itemErrors[index] ?? {}) };

  if (message === undefined) {
    delete nextLineErrors[field];
  } else {
    nextLineErrors[field] = message;
  }

  itemErrors[index] = nextLineErrors;

  return { ...current, itemErrors };
}

function countVisibleErrors(errors: NormalizedFormErrors): number {
  let count = 0;

  if (errors.customerName !== undefined) {
    count += 1;
  }

  if (errors.items !== undefined) {
    count += 1;
  }

  if (errors.status !== undefined) {
    count += 1;
  }

  for (const lineErrors of errors.itemErrors) {
    count += Object.values(lineErrors).filter(
      (message) => typeof message === 'string' && message.length > 0,
    ).length;
  }

  return count;
}

function validateCustomerName(value: string): string | undefined {
  return value.trim().length < 2 ? CUSTOMER_NAME_ERROR : undefined;
}

function validateLineField(line: OrderLineState, field: EditableLineField): string | undefined {
  if (field === 'productId') {
    return line.productId.trim().length === 0 ? PRODUCT_ID_ERROR : undefined;
  }

  if (field === 'quantity') {
    const quantity = parseNumericInput(line.quantity);

    return line.quantity.trim().length === 0 || !Number.isInteger(quantity) || quantity < 1
      ? QUANTITY_ERROR
      : undefined;
  }

  const unitPrice = parseNumericInput(line.unitPrice);

  return line.unitPrice.trim().length === 0 || !Number.isFinite(unitPrice) || unitPrice <= 0
    ? UNIT_PRICE_ERROR
    : undefined;
}

function normalizeMessage(value: string | null | undefined): string | null {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmedValue = value.trim();

  return trimmedValue.length > 0 ? trimmedValue : null;
}

function toErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  if (typeof error === 'string' && error.trim().length > 0) {
    return error;
  }

  return 'No fue posible guardar la orden. Inténtalo nuevamente.';
}

function resolveSubmitCallback(props: OrderFormProps, isEditing: boolean): OrderFormCallback | undefined {
  const candidates: Array<OrderFormCallback | undefined> = isEditing
    ? [
        props.onUpdateOrder,
        props.onUpdate,
        props.onSubmitOrder,
        props.onSubmit,
        props.onSave,
        props.onSuccess,
        props.onSaved,
      ]
    : [
        props.onCreateOrder,
        props.onCreate,
        props.onSubmitOrder,
        props.onSubmit,
        props.onSave,
        props.onSuccess,
        props.onSaved,
      ];

  return candidates.find(
    (candidate): candidate is OrderFormCallback => typeof candidate === 'function',
  );
}

function firstErrorSelector(errors: NormalizedFormErrors): string | null {
  if (errors.customerName !== undefined) {
    return '[data-field="customerName"]';
  }

  for (let index = 0; index < errors.itemErrors.length; index += 1) {
    const lineErrors = errors.itemErrors[index];

    if (lineErrors.productId !== undefined) {
      return `[data-field="items.${index}.productId"]`;
    }

    if (lineErrors.quantity !== undefined) {
      return `[data-field="items.${index}.quantity"]`;
    }

    if (lineErrors.unitPrice !== undefined) {
      return `[data-field="items.${index}.unitPrice"]`;
    }
  }

  if (errors.items !== undefined) {
    return '[data-order-form-add-line]';
  }

  if (errors.status !== undefined) {
    return '[data-field="status"]';
  }

  return null;
}

export function OrderForm(props: OrderFormProps): ReactElement {
  throw new Error('TODO(reto): OrderForm');
}

export default OrderForm;

// === ARCHIVO: client/src/features/orders/components/FeedbackBanner.tsx ===
import type { ReactElement } from 'react';

export type FeedbackTone = 'success' | 'error' | 'info';

export interface FeedbackMessage {
  tone: FeedbackTone;
  message: string;
}

export interface FeedbackBannerProps {
  tone: FeedbackTone;
  message: string;
  onDismiss?: () => void;
  dismissLabel?: string;
}

const FEEDBACK_TITLES: Record<FeedbackTone, string> = {
  success: 'Operación completada',
  error: 'No fue posible completar la operación',
  info: 'Información',
};

export function FeedbackBanner({
  tone,
  message,
  onDismiss,
  dismissLabel = 'Cerrar mensaje',
}: FeedbackBannerProps): ReactElement {
  const isError = tone === 'error';

  return (
    <div
      className={`feedback-banner feedback-banner--${tone}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-atomic="true"
    >
      <div className="feedback-banner__content">
        <strong className="feedback-banner__title">
          {FEEDBACK_TITLES[tone]}
        </strong>
        <p className="feedback-banner__message">{message}</p>
      </div>

      {onDismiss !== undefined && (
        <button
          type="button"
          className="feedback-banner__dismiss"
          onClick={onDismiss}
          aria-label={dismissLabel}
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}

export default FeedbackBanner;

// === ARCHIVO: client/src/features/orders/components/OrderDetails.tsx ===
import type { ReactElement } from 'react';
import type { Order } from '../model/order';

export interface OrderDetailsProps {
  order: Order | null;
  isLoading?: boolean;
  isUpdating?: boolean;
  isDeleting?: boolean;
  error?: string | null;
  onClose?: () => void;
  onEdit?: (order: Order) => void;
  onDelete?: (order: Order) => void;
  onRefresh?: () => void;
}

const STATUS_LABELS: Record<Order['status'], string> = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmada',
  CANCELLED: 'Cancelada',
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('es-CO', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function OrderDetails({
  order,
  isLoading = false,
  isUpdating = false,
  isDeleting = false,
  error = null,
  onClose,
  onEdit,
  onDelete,
  onRefresh,
}: OrderDetailsProps): ReactElement {
  if (order === null) {
    return (
      <section
        className="order-details order-details--empty"
        aria-labelledby="order-details-title"
      >
        <h2 id="order-details-title">Detalle de la orden</h2>
        <p>
          {isLoading
            ? 'Consultando la orden seleccionada…'
            : 'Selecciona una orden de la tabla para consultar su detalle.'}
        </p>
        {error !== null && (
          <p className="order-details__error" role="alert">
            {error}
          </p>
        )}
      </section>
    );
  }

  const isBusy = isLoading || isUpdating || isDeleting;

  return (
    <section
      className="order-details"
      aria-labelledby="order-details-title"
      aria-busy={isBusy}
    >
      <header className="order-details__header">
        <div>
          <p className="order-details__eyebrow">Orden {order.orderId}</p>
          <h2 id="order-details-title">{order.customerName}</h2>
        </div>

        <div className="order-details__header-actions">
          <span
            className={`order-status order-status--${order.status.toLowerCase()}`}
          >
            {STATUS_LABELS[order.status]}
          </span>
          {onClose !== undefined && (
            <button
              type="button"
              className="button button--ghost"
              onClick={onClose}
              aria-label="Cerrar detalle de la orden"
            >
              Cerrar
            </button>
          )}
        </div>
      </header>

      {error !== null && (
        <p className="order-details__error" role="alert">
          {error}
        </p>
      )}

      {isLoading && (
        <p className="order-details__loading" role="status">
          Actualizando la información de la orden…
        </p>
      )}

      <dl className="order-details__metadata">
        <div>
          <dt>Total</dt>
          <dd>{formatCurrency(order.total)}</dd>
        </div>
        <div>
          <dt>Creada</dt>
          <dd>
            <time dateTime={order.createdAt}>
              {formatDate(order.createdAt)}
            </time>
          </dd>
        </div>
        <div>
          <dt>Última actualización</dt>
          <dd>
            <time dateTime={order.updatedAt}>
              {formatDate(order.updatedAt)}
            </time>
          </dd>
        </div>
      </dl>

      <div className="order-details__items">
        <h3>Líneas de la orden</h3>
        <div className="order-details__table-wrapper">
          <table>
            <caption className="visually-hidden">
              Productos incluidos en la orden {order.orderId}
            </caption>
            <thead>
              <tr>
                <th scope="col">Producto</th>
                <th scope="col">Cantidad</th>
                <th scope="col">Precio unitario</th>
                <th scope="col">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, index) => (
                <tr key={`${item.productId}-${index}`}>
                  <td>{item.productId}</td>
                  <td>{item.quantity}</td>
                  <td>{formatCurrency(item.unitPrice)}</td>
                  <td>
                    {formatCurrency(item.quantity * item.unitPrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <footer className="order-details__actions">
        {onRefresh !== undefined && (
          <button
            type="button"
            className="button button--secondary"
            onClick={onRefresh}
            disabled={isBusy}
          >
            {isLoading ? 'Consultando…' : 'Actualizar'}
          </button>
        )}
        {onEdit !== undefined && (
          <button
            type="button"
            className="button button--secondary"
            onClick={() => onEdit(order)}
            disabled={isBusy}
          >
            {isUpdating ? 'Guardando…' : 'Editar orden'}
          </button>
        )}
        {onDelete !== undefined && (
          <button
            type="button"
            className="button button--danger"
            onClick={() => onDelete(order)}
            disabled={isBusy}
          >
            {isDeleting ? 'Eliminando…' : 'Eliminar orden'}
          </button>
        )}
      </footer>
    </section>
  );
}

export default OrderDetails;

// === ARCHIVO: client/src/features/orders/pages/OrdersPage.tsx ===
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { OrderDetails } from '../components/OrderDetails';
import { OrderForm } from '../components/OrderForm';
import { OrdersTable } from '../components/OrdersTable';
import { FeedbackBanner, type FeedbackMessage } from '../components/FeedbackBanner';
import { useCreateOrder } from '../hooks/use-create-order';
import { useDeleteOrder } from '../hooks/use-delete-order';
import { useOrders } from '../hooks/use-orders';
import { useUpdateOrder } from '../hooks/use-update-order';
import { createEmptyCreateOrderInput, type CreateOrderInput } from '../model/create-order-input';
import type { Order } from '../model/order';
import type { UpdateOrderInput } from '../model/update-order-input';
import type { OrdersApi } from '../ports/orders-api';

export interface OrdersPageProps {
  api?: OrdersApi | null;
  ordersApi?: OrdersApi | null;
}

function areSameOrders(currentOrders: readonly Order[], nextOrders: readonly Order[]): boolean {
  return (
    currentOrders.length === nextOrders.length &&
    currentOrders.every((order, index) => order === nextOrders[index])
  );
}

export function OrdersPage({ api = null, ordersApi = null }: OrdersPageProps) {
  const resolvedApi = api ?? ordersApi;
  const formSectionRef = useRef<HTMLElement>(null);
  const confirmDeleteButtonRef = useRef<HTMLButtonElement>(null);

  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<Order | null>(null);
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);
  const [formResetKey, setFormResetKey] = useState(0);

  const {
    orders: loadedOrders,
    isLoading: isLoadingOrders,
    error: ordersError,
    reload,
  } = useOrders({ api: resolvedApi, ordersApi: resolvedApi });

  const {
    create,
    isSubmitting: isCreating,
    error: createError,
  } = useCreateOrder({ api: resolvedApi, ordersApi: resolvedApi });

  const handleCollectionChange = useCallback((nextOrders: Order[]) => {
    setOrders((currentOrders) =>
      areSameOrders(currentOrders, nextOrders) ? currentOrders : nextOrders,
    );
  }, []);

  const {
    update,
    isSaving,
    error: updateError,
    order: updatedOrder,
  } = useUpdateOrder({
    api: resolvedApi,
    ordersApi: resolvedApi,
    orders,
    onOrdersChange: handleCollectionChange,
    onChange: handleCollectionChange,
  });

  const {
    remove,
    isDeleting,
    error: deleteError,
    deletedOrderId,
  } = useDeleteOrder({
    api: resolvedApi,
    ordersApi: resolvedApi,
    orders,
    onOrdersChange: handleCollectionChange,
    onChange: handleCollectionChange,
  });

  useEffect(() => {
    setOrders((currentOrders) =>
      areSameOrders(currentOrders, loadedOrders) ? currentOrders : [...loadedOrders],
    );
  }, [loadedOrders]);

  useEffect(() => {
    if (ordersError !== null) {
      setFeedback({ tone: 'error', message: ordersError });
    }
  }, [ordersError]);

  useEffect(() => {
    if (createError !== null) {
      setFeedback({ tone: 'error', message: createError });
    }
  }, [createError]);

  useEffect(() => {
    if (updateError !== null) {
      setFeedback({ tone: 'error', message: updateError });
    }
  }, [updateError]);

  useEffect(() => {
    if (deleteError !== null) {
      setFeedback({ tone: 'error', message: deleteError });
    }
  }, [deleteError]);

  useEffect(() => {
    if (updatedOrder !== null) {
      setFeedback({ tone: 'success', message: `La orden ${updatedOrder.orderId} se actualizó correctamente.` });
      setEditingOrder(null);
    }
  }, [updatedOrder]);

  useEffect(() => {
    if (deletedOrderId !== null) {
      setFeedback({ tone: 'success', message: `La orden ${deletedOrderId} se eliminó correctamente.` });
      setDeleteCandidate(null);
      setSelectedOrderId((currentId) => (currentId === deletedOrderId ? null : currentId));
    }
  }, [deletedOrderId]);

  useEffect(() => {
    if (deleteCandidate !== null) {
      confirmDeleteButtonRef.current?.focus();
    }
  }, [deleteCandidate]);

  const selectedOrder = useMemo(
    () => orders.find((order) => order.orderId === selectedOrderId) ?? null,
    [orders, selectedOrderId],
  );

  const isBusy = isLoadingOrders || isCreating || isSaving || isDeleting;

  const handleCreate = useCallback(
    async (input: CreateOrderInput) => {
      const created = await create(input);
      if (created !== null) {
        setOrders((currentOrders) => [created, ...currentOrders]);
        setFeedback({ tone: 'success', message: `La orden ${created.orderId} se creó correctamente.` });
        setFormResetKey((key) => key + 1);
      }
    },
    [create],
  );

  const handleUpdate = useCallback(
    async (orderId: string, input: UpdateOrderInput) => {
      await update(orderId, input);
    },
    [update],
  );

  const handleSelect = useCallback((order: Order) => {
    setSelectedOrderId(order.orderId);
  }, []);

  const handleEdit = useCallback((order: Order) => {
    setEditingOrder(order);
    setSelectedOrderId(order.orderId);
    formSectionRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleRequestDelete = useCallback((order: Order) => {
    setDeleteCandidate(order);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (deleteCandidate === null) {
      return;
    }
    await remove(deleteCandidate.orderId);
  }, [deleteCandidate, remove]);

  const handleCancelDelete = useCallback(() => {
    setDeleteCandidate(null);
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingOrder(null);
  }, []);

  const handleDismissFeedback = useCallback(() => {
    setFeedback(null);
  }, []);

  const handleRefresh = useCallback(() => {
    void reload();
  }, [reload]);

  return (
    <main className="orders-page">
      <header>
        <h1>Órdenes</h1>
        <button type="button" onClick={handleRefresh} disabled={isBusy}>
          Actualizar listado
        </button>
      </header>

      {feedback !== null && (
        <FeedbackBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={handleDismissFeedback}
        />
      )}

      <section aria-labelledby="orders-list-title">
        <h2 id="orders-list-title">Listado de órdenes</h2>
        <OrdersTable
          orders={orders}
          isLoading={isLoadingOrders}
          error={ordersError}
          selectedOrderId={selectedOrderId}
          deletingOrderId={isDeleting ? deleteCandidate?.orderId ?? null : null}
          isDeleting={isDeleting}
          pendingDeleteOrderId={deleteCandidate?.orderId ?? null}
          isActionInProgress={isBusy}
          actionError={deleteError}
          onView={handleSelect}
          onEdit={handleEdit}
          onDelete={handleRequestDelete}
          onConfirmDelete={handleConfirmDelete}
          onCancelDelete={handleCancelDelete}
        />
      </section>

      {selectedOrder !== null && (
        <OrderDetails
          order={selectedOrder}
          isLoading={false}
          isUpdating={isSaving}
          isDeleting={isDeleting}
          error={null}
          onClose={() => setSelectedOrderId(null)}
          onEdit={handleEdit}
          onDelete={handleRequestDelete}
          onRefresh={handleRefresh}
        />
      )}

      <section ref={formSectionRef} aria-labelledby="order-form-title">
        <h2 id="order-form-title">{editingOrder !== null ? 'Editar orden' : 'Nueva orden'}</h2>
        {editingOrder !== null ? (
          <OrderForm
            key={`edit-${editingOrder.orderId}`}
            mode="edit"
            order={editingOrder}
            orderId={editingOrder.orderId}
            isSubmitting={isSaving}
            submitError={updateError}
            onSubmit={(input: UpdateOrderInput) => handleUpdate(editingOrder.orderId, input)}
            onCancel={handleCancelEdit}
            submitLabel="Guardar cambios"
            showStatus
          />
        ) : (
          <OrderForm
            key={`create-${formResetKey}`}
            mode="create"
            initialValues={createEmptyCreateOrderInput()}
            isSubmitting={isCreating}
            submitError={createError}
            onSubmit={(input: CreateOrderInput) => handleCreate(input)}
            submitLabel="Crear orden"
          />
        )}
      </section>
    </main>
  );
}

// === ARCHIVO: client/src/app/App.tsx ===
import { useMemo } from 'react';

import { HttpOrdersApi } from '../features/orders/adapters/http-orders-api';
import { OrdersPage } from '../features/orders/pages/OrdersPage';

// Este composition root es el único punto del cliente que conoce el adaptador
// HTTP concreto. La feature recibe el puerto de órdenes y permanece aislada de
// la infraestructura, de las credenciales y de cualquier detalle de AWS.
export function App() {
  // El puerto conserva la misma identidad entre renders para que los hooks no
  // reinicien innecesariamente sus cargas ni pierdan el estado de la interfaz.
  const ordersApi = useMemo(() => new HttpOrdersApi(), []);
  const pageProps = {
    api: ordersApi,
    ordersApi,
  };

  return (
    <div className="app-shell">
      <OrdersPage {...pageProps} />
    </div>
  );
}

export default App;

// === ARCHIVO: infra/README.md ===
# Tabla de órdenes en AWS con Terraform

Infraestructura como código para aprovisionar una tabla de Amazon DynamoDB destinada a órdenes y la política de acceso asociada. El módulo `orders-table` encapsula los recursos y expone sus valores mediante salidas de Terraform.

## Requisitos

- [Terraform](https://developer.hashicorp.com/terraform/install) **1.10.x**.
- AWS Provider **5.x**.
- Credenciales de AWS con permisos para administrar los recursos declarados en este repositorio, incluidos Amazon DynamoDB y AWS IAM.
- Acceso a la región de AWS configurada para el entorno.

Comprueba las herramientas instaladas:

```bash
terraform version
```

Las credenciales pueden proporcionarse mediante el mecanismo estándar del AWS Provider, por ejemplo variables de entorno, un perfil compartido de AWS o un rol de IAM. No almacenes claves de acceso, tokens ni otros secretos en archivos `.tf`, `.tfvars` o en el control de versiones.

## Recursos que define

La configuración raíz utiliza el módulo local `./modules/orders-table`, que contiene:

- La definición de la tabla de DynamoDB para órdenes.
- Los atributos, claves e índices declarados por el módulo.
- La política de IAM que concede el acceso requerido sobre la tabla.
- Las salidas con los identificadores y valores necesarios para consumir el módulo.

La configuración raíz también define:

- El proveedor y las restricciones de versión de Terraform.
- Las variables de entrada y el archivo de valores del entorno `dev`.
- La invocación del módulo.
- Las salidas expuestas por el entorno.

Consulta los archivos `main.tf`, `variables.tf` y `outputs.tf` de cada nivel para conocer los nombres y valores exactos de variables, recursos y salidas.

## Estructura del repositorio

```text
.
├── versions.tf                         # Versiones de Terraform y proveedores
├── providers.tf                        # Configuración del AWS Provider
├── variables.tf                        # Variables de la configuración raíz
├── main.tf                             # Invocación del módulo orders-table
├── outputs.tf                          # Salidas de la configuración raíz
├── environments/
│   └── dev/
│       └── terraform.tfvars            # Valores no secretos para desarrollo
└── modules/
    └── orders-table/
        ├── main.tf                     # Recursos principales de DynamoDB
        ├── variables.tf                # Entradas del módulo
        ├── outputs.tf                  # Salidas del módulo
        └── access-policy.tf            # Política de acceso a la tabla
```

## Validación local

Ejecuta los comandos desde la raíz del repositorio.

### 1. Revisar el formato

```bash
terraform fmt -check -recursive
```

Para aplicar automáticamente el formato canónico:

```bash
terraform fmt -recursive
```

### 2. Inicializar Terraform

Para validar la configuración sin configurar un backend remoto:

```bash
terraform init -backend=false
```

Si el proyecto utiliza un backend remoto en tu entorno de trabajo, inicialízalo con la configuración correspondiente antes de ejecutar planes o despliegues.

### 3. Validar la configuración

```bash
terraform validate
```

### 4. Generar un plan para desarrollo

```bash
terraform plan \
  -var-file="environments/dev/terraform.tfvars"
```

Revisa el plan antes de aplicar cambios. Confirma especialmente la región, los nombres de los recursos, las claves de la tabla y las acciones permitidas por la política de IAM.

## Despliegue en desarrollo

Después de validar la configuración y revisar el plan:

```bash
terraform apply \
  -var-file="environments/dev/terraform.tfvars"
```

Terraform mostrará nuevamente los cambios y solicitará confirmación. Este comando puede crear o modificar recursos reales en AWS y generar costos.

Para consultar las salidas después del despliegue:

```bash
terraform output
```

## Eliminación de recursos

Cuando el entorno ya no sea necesario, revisa y confirma la destrucción de los recursos administrados por esta configuración:

```bash
terraform destroy \
  -var-file="environments/dev/terraform.tfvars"
```

No ejecutes este comando sobre un entorno compartido sin verificar antes el plan de destrucción. La eliminación de una tabla de DynamoDB puede provocar pérdida permanente de datos.

## Variables y salidas

Los valores del entorno de desarrollo se encuentran en:

```text
environments/dev/terraform.tfvars
```

Ese archivo debe contener únicamente valores no secretos. Las credenciales y otros datos sensibles deben inyectarse mediante el mecanismo seguro de autenticación o gestión de secretos disponible en el entorno de ejecución.

Las variables disponibles, sus tipos y sus valores por defecto se documentan en `variables.tf` y `modules/orders-table/variables.tf`. Los valores exportados se consultan en `outputs.tf` y `modules/orders-table/outputs.tf`.

## Convenciones

- Mantén los cambios de infraestructura dentro del módulo cuando correspondan al dominio de la tabla de órdenes.
- Expón valores entre módulos mediante variables y salidas; evita referencias directas a detalles internos.
- Usa archivos `.tfvars` separados por entorno y no incluyas secretos en ellos.
- Ejecuta `terraform fmt -recursive` y `terraform validate` antes de proponer cambios.
- Revisa siempre el plan de Terraform antes de aplicar modificaciones en una cuenta compartida.
- No confirmes en el repositorio credenciales, archivos de estado, directorios `.terraform` ni planes binarios.

## Solución de problemas

- **Credenciales no encontradas:** configura un perfil o rol válido y comprueba la autenticación con AWS antes de ejecutar Terraform.
- **Permisos insuficientes:** verifica que la identidad utilizada pueda administrar los recursos de DynamoDB e IAM declarados.
- **Errores de inicialización de proveedores:** elimina únicamente el estado local de inicialización si es seguro hacerlo y vuelve a ejecutar `terraform init -backend=false`.
- **Diferencias de formato:** ejecuta `terraform fmt -recursive` y revisa los cambios.
- **Configuración inválida:** ejecuta `terraform validate` y corrige primero los errores de sintaxis, tipos o referencias antes de generar un plan.

// === ARCHIVO: infra/versions.tf ===
terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

// === ARCHIVO: infra/providers.tf ===
provider "aws" {
  region = "us-east-1"
}

// === ARCHIVO: infra/environments/dev/terraform.tfvars ===
# Valores del entorno de desarrollo. Se aplican con:
# terraform plan -var-file=environments/dev/terraform.tfvars

project_name = "orders-platform"
environment  = "dev"
table_name   = "orders-dev"

billing_mode = "PAY_PER_REQUEST"

# En desarrollo se desactivan las protecciones con costo o que bloquean el ciclo
# de pruebas; en staging y produccion deben activarse.
enable_point_in_time_recovery = false
deletion_protection_enabled   = false

# Indice para consultar las ordenes de un cliente ordenadas por fecha de creacion.
global_secondary_indexes = [
  {
    name            = "customer-created-index"
    hash_key        = "customerId"
    range_key       = "createdAt"
    projection_type = "ALL"
  }
]

tags = {
  Owner              = "frontend-team"
  CostCenter         = "engineering"
  DataClassification = "internal"
}

// === ARCHIVO: infra/variables.tf ===
variable "project_name" {
  description = "Nombre corto del proyecto; se usa como prefijo logico y en las etiquetas de todos los recursos."
  type        = string
  default     = "orders-platform"

  validation {
    condition     = can(regex("^[a-z0-9][a-z0-9-]{2,31}$", var.project_name))
    error_message = "project_name debe tener entre 3 y 32 caracteres, en minusculas, numeros o guiones."
  }
}

variable "environment" {
  description = "Nombre del entorno desplegado. Controla etiquetas y valores por defecto de proteccion de datos."
  type        = string
  default     = "dev"

  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "environment debe ser dev, staging o prod."
  }
}

variable "table_name" {
  description = "Nombre fisico de la tabla DynamoDB donde se persisten las ordenes."
  type        = string
  default     = "orders-dev"

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name solo admite letras, numeros, guion, guion bajo y punto (3 a 255 caracteres)."
  }
}

variable "billing_mode" {
  description = "Modo de facturacion de la tabla. PAY_PER_REQUEST evita aprovisionar capacidad en entornos con carga variable."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = contains(["PAY_PER_REQUEST", "PROVISIONED"], var.billing_mode)
    error_message = "billing_mode debe ser PAY_PER_REQUEST o PROVISIONED."
  }
}

variable "read_capacity" {
  description = "Unidades de lectura aprovisionadas; solo se aplica cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5

  validation {
    condition     = var.read_capacity >= 1
    error_message = "read_capacity debe ser mayor o igual a 1."
  }
}

variable "write_capacity" {
  description = "Unidades de escritura aprovisionadas; solo se aplica cuando billing_mode es PROVISIONED."
  type        = number
  default     = 5

  validation {
    condition     = var.write_capacity >= 1
    error_message = "write_capacity debe ser mayor o igual a 1."
  }
}

variable "enable_point_in_time_recovery" {
  description = "Habilita la recuperacion a un punto en el tiempo. Recomendado en staging y produccion."
  type        = bool
  default     = true
}

variable "deletion_protection_enabled" {
  description = "Impide borrar la tabla por accidente. En dev se desactiva para permitir ciclos rapidos de creacion y destruccion."
  type        = bool
  default     = false
}

variable "kms_key_arn" {
  description = "ARN opcional de una clave KMS propia para cifrar la tabla. Si es null se usa la clave administrada por AWS."
  type        = string
  default     = null
}

variable "global_secondary_indexes" {
  description = "Indices secundarios globales que habilitan consultas por atributos distintos de la clave primaria."
  type = list(object({
    name               = string
    hash_key           = string
    hash_key_type      = optional(string, "S")
    range_key          = optional(string)
    range_key_type     = optional(string, "S")
    projection_type    = optional(string, "ALL")
    non_key_attributes = optional(list(string), [])
    read_capacity      = optional(number)
    write_capacity     = optional(number)
  }))
  default = []

  validation {
    condition     = alltrue([for index in var.global_secondary_indexes : contains(["ALL", "KEYS_ONLY", "INCLUDE"], index.projection_type)])
    error_message = "projection_type de cada indice debe ser ALL, KEYS_ONLY o INCLUDE."
  }
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con las etiquetas base de proyecto y entorno."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/orders-table/main.tf ===
locals {
  provisioned_capacity = var.billing_mode == "PROVISIONED"

  base_tags = merge(
    {
      Project     = var.project
      Environment = var.environment
      ManagedBy   = "terraform"
      Component   = "orders-table"
    },
    var.tags
  )

  table_key_attributes = concat(
    [{ name = var.partition_key_name, type = var.partition_key_type }],
    var.sort_key_name == null ? [] : [{ name = var.sort_key_name, type = var.sort_key_type }]
  )

  index_key_attributes = flatten([
    for index in var.global_secondary_indexes : concat(
      [{ name = index.hash_key, type = index.hash_key_type }],
      index.range_key == null ? [] : [{ name = index.range_key, type = index.range_key_type }]
    )
  ])

  # El mapa deduplica atributos compartidos entre la tabla y sus indices.
  attribute_definitions = {
    for attribute in concat(local.table_key_attributes, local.index_key_attributes) :
    attribute.name => attribute.type
  }
}

resource "aws_dynamodb_table" "orders" {
  name         = var.table_name
  billing_mode = var.billing_mode
  hash_key     = var.partition_key_name
  range_key    = var.sort_key_name

  read_capacity  = local.provisioned_capacity ? var.read_capacity : null
  write_capacity = local.provisioned_capacity ? var.write_capacity : null

  deletion_protection_enabled = var.deletion_protection_enabled

  dynamic "attribute" {
    for_each = local.attribute_definitions

    content {
      name = attribute.key
      type = attribute.value
    }
  }

  dynamic "global_secondary_index" {
    for_each = var.global_secondary_indexes

    content {
      name               = global_secondary_index.value.name
      hash_key           = global_secondary_index.value.hash_key
      range_key          = global_secondary_index.value.range_key
      projection_type    = global_secondary_index.value.projection_type
      non_key_attributes = global_secondary_index.value.projection_type == "INCLUDE" ? global_secondary_index.value.non_key_attributes : null
      read_capacity      = local.provisioned_capacity ? coalesce(global_secondary_index.value.read_capacity, var.read_capacity) : null
      write_capacity     = local.provisioned_capacity ? coalesce(global_secondary_index.value.write_capacity, var.write_capacity) : null
    }
  }

  server_side_encryption {
    enabled     = var.enable_encryption
    kms_key_arn = var.enable_encryption ? var.kms_key_arn : null
  }

  point_in_time_recovery {
    enabled = var.enable_point_in_time_recovery
  }

  tags = local.base_tags
}

// === ARCHIVO: infra/modules/orders-table/variables.tf ===
variable "project" {
  description = "Nombre del proyecto propietario de la tabla; se propaga a las etiquetas de los recursos."
  type        = string

  validation {
    condition     = length(var.project) >= 3
    error_message = "project debe tener al menos 3 caracteres."
  }
}

variable "environment" {
  description = "Entorno donde se despliega la tabla, por ejemplo dev, staging o prod."
  type        = string
}

variable "table_name" {
  description = "Nombre fisico de la tabla de ordenes. Debe ser unico dentro de la cuenta y region."
  type        = string

  validation {
    condition     = can(regex("^[a-zA-Z0-9_.-]{3,255}$", var.table_name))
    error_message = "table_name solo admite letras, numeros, guion, guion bajo y punto."
  }
}

variable "billing_mode" {
  description = "Modo de facturacion de la tabla y de sus indices secundarios."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = contains(["PAY_PER_REQUEST", "PROVISIONED"], var.billing_mode)
    error_message = "billing_mode debe ser PAY_PER_REQUEST o PROVISIONED."
  }
}

variable "read_capacity" {
  description = "Capacidad de lectura por defecto cuando se usa aprovisionamiento; puede sobrescribirse por indice."
  type        = number
  default     = 5
}

variable "write_capacity" {
  description = "Capacidad de escritura por defecto cuando se usa aprovisionamiento; puede sobrescribirse por indice."
  type        = number
  default     = 5
}

variable "partition_key_name" {
  description = "Nombre del atributo que actua como clave de particion de la orden."
  type        = string
  default     = "orderId"
}

variable "partition_key_type" {
  description = "Tipo DynamoDB de la clave de particion: S para texto, N para numero o B para binario."
  type        = string
  default     = "S"

  validation {
    condition     = contains(["S", "N", "B"], var.partition_key_type)
    error_message = "partition_key_type debe ser S, N o B."
  }
}

variable "sort_key_name" {
  description = "Nombre opcional de la clave de ordenacion. Null cuando la tabla solo usa clave de particion."
  type        = string
  default     = null
}

variable "sort_key_type" {
  description = "Tipo DynamoDB de la clave de ordenacion cuando sort_key_name esta definido."
  type        = string
  default     = "S"

  validation {
    condition     = contains(["S", "N", "B"], var.sort_key_type)
    error_message = "sort_key_type debe ser S, N o B."
  }
}

variable "global_secondary_indexes" {
  description = "Definiciones de indices secundarios globales para las consultas alternativas del dominio."
  type = list(object({
    name               = string
    hash_key           = string
    hash_key_type      = optional(string, "S")
    range_key          = optional(string)
    range_key_type     = optional(string, "S")
    projection_type    = optional(string, "ALL")
    non_key_attributes = optional(list(string), [])
    read_capacity      = optional(number)
    write_capacity     = optional(number)
  }))
  default = []
}

variable "enable_encryption" {
  description = "Activa el cifrado del lado del servidor con la clave administrada por AWS o con kms_key_arn."
  type        = bool
  default     = true
}

variable "kms_key_arn" {
  description = "ARN opcional de clave KMS propia. Null utiliza la clave administrada por AWS para DynamoDB."
  type        = string
  default     = null
}

variable "enable_point_in_time_recovery" {
  description = "Activa copias continuas para restaurar la tabla a un instante anterior."
  type        = bool
  default     = true
}

variable "deletion_protection_enabled" {
  description = "Protege la tabla contra borrados accidentales. Debe activarse fuera de desarrollo."
  type        = bool
  default     = false
}

variable "tags" {
  description = "Etiquetas adicionales que se fusionan con las etiquetas base del modulo."
  type        = map(string)
  default     = {}
}

// === ARCHIVO: infra/modules/orders-table/outputs.tf ===
output "table_name" {
  description = "Nombre fisico de la tabla de ordenes, util para configurar el cliente de persistencia de la aplicacion."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla de ordenes, usado para componer politicas de acceso o referencias entre modulos."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador interno de la tabla en Terraform, equivalente al nombre para dependencias explicitas."
  value       = aws_dynamodb_table.orders.id
}

output "access_policy_arn" {
  description = "ARN de la politica IAM de minimo privilegio que habilita las operaciones CRUD sobre la tabla y sus indices."
  value       = aws_iam_policy.orders_table_access.arn
}

output "access_policy_name" {
  description = "Nombre de la politica IAM para asociarla a roles de ejecucion o usuarios de despliegue."
  value       = aws_iam_policy.orders_table_access.name
}

// === ARCHIVO: infra/modules/orders-table/access-policy.tf ===
locals {
  table_arn = aws_dynamodb_table.orders.arn

  secondary_index_arns = [
    for index in var.global_secondary_indexes :
    "${local.table_arn}/index/${index.name}"
  ]

  # Se enumeran los ARN concretos en lugar de usar comodines globales de recursos.
  table_and_index_arns = concat([local.table_arn], local.secondary_index_arns)
}

data "aws_iam_policy_document" "orders_table_access" {
  statement {
    sid    = "OrdersTableCrudAccess"
    effect = "Allow"

    actions = [
      "dynamodb:BatchGetItem",
      "dynamodb:BatchWriteItem",
      "dynamodb:ConditionCheckItem",
      "dynamodb:DeleteItem",
      "dynamodb:GetItem",
      "dynamodb:PutItem",
      "dynamodb:Query",
      "dynamodb:Scan",
      "dynamodb:UpdateItem",
    ]

    resources = local.table_and_index_arns
  }

  statement {
    sid    = "OrdersTableMetadataAccess"
    effect = "Allow"

    actions = [
      "dynamodb:DescribeContinuousBackups",
      "dynamodb:DescribeTable",
      "dynamodb:DescribeTimeToLive",
    ]

    resources = [local.table_arn]
  }
}

resource "aws_iam_policy" "orders_table_access" {
  name        = "${var.table_name}-access"
  description = "Permisos CRUD de minimo privilegio para la tabla de ordenes ${var.table_name} y sus indices."
  policy      = data.aws_iam_policy_document.orders_table_access.json

  tags = local.base_tags
}

// === ARCHIVO: infra/main.tf ===
# providers.tf centraliza la configuracion del proveedor AWS para evitar credenciales o regiones duplicadas.
# Las variables se cargan desde environments/dev/terraform.tfvars al ejecutar plan o apply para ese entorno.

locals {
  resource_tags = merge(
    var.tags,
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "terraform"
      Component   = "orders-table"
    }
  )
}

module "orders_table" {
  source = "./modules/orders-table"

  project     = var.project_name
  environment = var.environment
  table_name  = var.table_name

  billing_mode   = var.billing_mode
  read_capacity  = var.read_capacity
  write_capacity = var.write_capacity

  enable_point_in_time_recovery = var.enable_point_in_time_recovery
  deletion_protection_enabled   = var.deletion_protection_enabled
  kms_key_arn                   = var.kms_key_arn
  global_secondary_indexes      = var.global_secondary_indexes

  tags = local.resource_tags
}

// === ARCHIVO: infra/outputs.tf ===
output "orders_table_name" {
  description = "Nombre fisico de la tabla donde la aplicacion persiste las ordenes del entorno seleccionado."
  value       = module.orders_table.table_name
}

output "orders_table_arn" {
  description = "ARN de la tabla de ordenes para integraciones, permisos o referencias desde otros modulos."
  value       = module.orders_table.table_arn
}

output "orders_access_policy_arn" {
  description = "ARN de la politica IAM de minimo privilegio que permite operar la tabla y sus indices."
  value       = module.orders_table.access_policy_arn
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.

Tablas de DynamoDB: `orders-table` (pk `id`).


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "orders-table" "id"

```
