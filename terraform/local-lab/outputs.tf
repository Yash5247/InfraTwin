output "project" {
  value = var.project_name
}

output "inventory_path" {
  value = local_file.server_inventory.filename
}

output "controller_ip" {
  value = var.servers["control"]
}

output "application_ip" {
  value = var.servers["app"]
}

output "database_ip" {
  value = var.servers["db"]
}

output "application_url" {
  value = "http://${var.servers["app"]}"
}
