module "local_servers" {
  source   = "./modules/server-file"
  for_each = var.servers

  name      = each.key
  ip        = each.value
  directory = "${path.module}/generated/modules"
}

