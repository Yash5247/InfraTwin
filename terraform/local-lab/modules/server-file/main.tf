terraform {
  required_providers {
    local = {
      source  = "hashicorp/local"
      version = "~> 2.5"
    }
  }
}

variable "name" {
  type = string
}

variable "ip" {
  type = string
}

variable "directory" {
  type = string
}

resource "local_file" "server" {
  filename = "${var.directory}/${var.name}.txt"
  content  = "Server: ${var.name}\nIP: ${var.ip}\n"
}

output "filename" {
  value = local_file.server.filename
}
