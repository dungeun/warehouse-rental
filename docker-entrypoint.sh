#!/bin/sh
set -e

echo "Waiting for postgres..."

# Wait for postgres to be ready (using nc to check port availability)
until nc -z $(echo $DATABASE_URL | sed 's/.*@\(.*\):.*/\1/') $(echo $DATABASE_URL | sed 's/.*:\([0-9]*\)\/.*/\1/') 2>/dev/null; do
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
