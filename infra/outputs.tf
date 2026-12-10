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