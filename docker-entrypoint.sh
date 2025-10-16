#!/bin/sh
set -e

echo "Waiting for postgres..."

# Simple wait for postgres to be ready
until PGPASSWORD=$POSTGRES_PASSWORD psql -h "postgres" -U "$POSTGRES_USER" -c '\q' 2>/dev/null; do
  echo "Postgres is unavailable - sleeping"
  sleep 2
done

echo "Postgres is up - executing command"

# Run migrations
echo "Running migrations..."
npx prisma migrate deploy

# Seed database
echo "Seeding database..."
npx prisma db seed || echo "Seed already completed or failed"

# Start the application
echo "Starting application..."
exec node server.js
