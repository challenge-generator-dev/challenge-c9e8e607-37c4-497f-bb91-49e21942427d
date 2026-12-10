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