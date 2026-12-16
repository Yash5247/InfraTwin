variable "project_name" {
  description = "Project name"
  type        = string
  default     = "InfraTwin"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "development"
}

variable "server_count" {
  description = "Number of servers"
  type        = number
  default     = 3
}

variable "username" {
  type    = string
  default = "yash"
}

variable "servers" {
  description = "Local infrastructure IP addresses"
  type        = map(string)

  default = {
    control = "192.168.56.10"
    app     = "192.168.56.11"
    db      = "192.168.56.12"
  }
}
