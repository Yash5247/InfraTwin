terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
  }
}

resource "local_file" "server_inventory" {
  filename = "${path.module}/servers.txt"

  content = <<-EOT
    Project: ${var.project_name}
    Environment: ${var.environment}
    Server Count: ${var.server_count}

    Controller: ${var.servers["control"]}
    Application: ${var.servers["app"]}
    Database: ${var.servers["db"]}

    Username: ${var.username}
  EOT
}
