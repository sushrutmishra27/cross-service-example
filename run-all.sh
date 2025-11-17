#!/bin/bash

# Script to run all services in separate terminal windows (macOS)
# Usage: ./run-all.sh

echo "Starting all services..."

# Function to run a service in a new terminal window
run_service() {
    osascript -e "tell application \"Terminal\" to do script \"cd '$(pwd)' && cd $1 && npm run dev\""
}

# Start each service
run_service "service-user"
sleep 1
run_service "service-events"
sleep 1
run_service "service-api-gateway"
sleep 1
run_service "service-analytics"
sleep 1
run_service "service-notification"

echo "All services started! Check your terminal windows."

