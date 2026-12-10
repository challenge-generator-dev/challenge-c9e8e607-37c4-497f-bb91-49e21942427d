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