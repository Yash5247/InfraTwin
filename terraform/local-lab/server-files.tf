resource "local_file" "server" {
  for_each = var.servers

  filename = "${path.module}/generated/${each.key}.txt"

  content = <<-EOT
    Server: ${each.key}
    IP: ${each.value}
    Username: ${var.username}
  EOT
}
