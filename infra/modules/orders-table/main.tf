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