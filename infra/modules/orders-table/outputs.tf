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