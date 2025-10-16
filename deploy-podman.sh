#!/bin/bash
set -e

echo "=== Warehouse Rental Podman Deployment ==="

# Configuration
POSTGRES_CONTAINER="warehouse-postgres"
WEB_CONTAINER="warehouse-web"
POSTGRES_PORT="5436"
WEB_PORT="3010"

# Database credentials
POSTGRES_USER="warehouseuser"
POSTGRES_PASSWORD="warehouse2024!"
POSTGRES_DB="warehouse_rental"

# Stop and remove existing containers
echo "Stopping existing containers..."
podman stop $WEB_CONTAINER $POSTGRES_CONTAINER 2>/dev/null || true
podman rm $WEB_CONTAINER $POSTGRES_CONTAINER 2>/dev/null || true

# Start PostgreSQL
echo "Starting PostgreSQL..."
podman run -d \
  --name $POSTGRES_CONTAINER \
  -e POSTGRES_USER=$POSTGRES_USER \
  -e POSTGRES_PASSWORD=$POSTGRES_PASSWORD \
  -e POSTGRES_DB=$POSTGRES_DB \
  -e PGDATA=/var/lib/postgresql/data/pgdata \
  -v warehouse-data:/var/lib/postgresql/data \
  -p $POSTGRES_PORT:5432 \
  --restart unless-stopped \
  postgres:15-alpine

# Wait for PostgreSQL to be ready
echo "Waiting for PostgreSQL to be ready..."
sleep 10

# Start Web application (connecting to host's PostgreSQL port)
echo "Starting Web application..."
podman run -d \
  --name $WEB_CONTAINER \
  -e DATABASE_URL="postgresql://$POSTGRES_USER:$POSTGRES_PASSWORD@141.164.60.51:$POSTGRES_PORT/$POSTGRES_DB?schema=public" \
  -e NEXTAUTH_URL="http://141.164.60.51:$WEB_PORT" \
  -e NEXTAUTH_SECRET="your-super-secret-key-change-this-in-production" \
  -e NODE_ENV=production \
  -p $WEB_PORT:3000 \
  --restart unless-stopped \
  localhost/warehouse-rental_web:latest

# Check status
echo ""
echo "=== Deployment Complete ==="
echo "PostgreSQL: Port $POSTGRES_PORT"
echo "Web Application: http://141.164.60.51:$WEB_PORT"
echo ""
echo "Container Status:"
podman ps | grep warehouse

echo ""
echo "Checking application logs (first 20 lines)..."
sleep 3
podman logs $WEB_CONTAINER 2>&1 | tail -20
