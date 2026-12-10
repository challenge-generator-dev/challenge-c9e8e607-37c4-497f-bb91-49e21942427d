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