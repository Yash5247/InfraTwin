# Database Connectivity

## Infrastructure

Application server: app-01 (192.168.56.11)
Database server: db-01 (192.168.56.12)
PostgreSQL version: 18
Database: infratwin
Application role: infratwin_app
Port: 5432

## Verified results

- Remote PostgreSQL connectivity.
- Authentication using Ansible Vault credentials.
- TLS encryption.
- Temporary password file cleanup.
- Ansible execution: 5 successful tasks, 0 failures.

## Configuration management

Verification playbook:
ansible/verify-db-connection.yml

The PostgreSQL listening configuration must be incorporated
into the existing Ansible database role.

TLS server identity verification is a future security task.
