#!/usr/bin/env bash

SERVERS=("app" "db")
FAILED=0

echo "======================================"
echo " INFRATWIN CLUSTER HEALTH MONITOR"
echo "======================================"
date

for SERVER in "${SERVERS[@]}"; do

    echo ""
    echo "Checking server: $SERVER"
    echo "--------------------------------------"

    if ssh \
        -o ConnectTimeout=5 \
        -o BatchMode=yes \
        "$SERVER" '
            echo "Hostname: $(hostname)"

            echo "Uptime:"
            uptime

            echo "Memory:"
            free -h

            echo "Disk:"
            df -h /

            echo "CPU Load:"
            cat /proc/loadavg

            echo "Failed Services:"
            systemctl --failed --no-pager
        '
    then
        echo "STATUS: REACHABLE"
    else
        echo "STATUS: CONNECTION FAILED"
        FAILED=$((FAILED + 1))
    fi

done

echo ""
echo "======================================"
echo "Total Servers: ${#SERVERS[@]}"
echo "Failed Connections: $FAILED"
echo "======================================"

if [ "$FAILED" -gt 0 ]; then
    exit 1
fi

exit 0
