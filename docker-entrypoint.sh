#!/bin/sh
set -e

echo "Waiting for postgres..."

# Extract database connection details from DATABASE_URL
DB_HOST=$(echo "$DATABASE_URL" | sed -n 's/.*@\([^:]*\):.*/\1/p')
DB_USER=$(echo "$DATABASE_URL" | sed -n 's/.*:\/\/\([^:]*\):.*/\1/p')
DB_PASS=$(echo "$DATABASE_URL" | sed -n 's/.*:\/\/[^:]*:\([^@]*\)@.*/\1/p')

# Wait for postgres to be ready
until PGPASSWORD="$DB_PASS" psql -h "$DB_HOST" -U "$DB_USER" -c '\q' 2>/dev/null; do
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
