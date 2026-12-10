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