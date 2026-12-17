from alembic import op
import sqlalchemy as sa


revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    servers = op.create_table(
        "servers",

        sa.Column(
            "id",
            sa.Integer(),
            primary_key=True
        ),

        sa.Column(
            "hostname",
            sa.String(100),
            nullable=False,
            unique=True
        ),

        sa.Column(
            "ip_address",
            sa.String(45),
            nullable=False
        ),

        sa.Column(
            "role",
            sa.String(100),
            nullable=False
        ),

        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now()
        )
    )

    op.bulk_insert(
        servers,
        [
            {
                "hostname": "control-01",
                "ip_address": "192.168.56.10",
                "role": "Automation Controller"
            },
            {
                "hostname": "app-01",
                "ip_address": "192.168.56.11",
                "role": "Application Server"
            },
            {
                "hostname": "db-01",
                "ip_address": "192.168.56.12",
                "role": "Database Server"
            }
        ]
    )


def downgrade():
    op.drop_table("servers")
