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