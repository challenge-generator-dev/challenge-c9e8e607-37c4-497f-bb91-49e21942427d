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