# Warehouse Rental Deployment Summary

## Deployment Status
✅ **SUCCESSFULLY DEPLOYED** - Application is running and accessible

## Server Information
- **Server**: 141.164.60.51
- **Application URL**: http://141.164.60.51:3010
- **PostgreSQL**: Port 5436
- **Environment**: Production

## Containers Running
- **warehouse-postgres**: PostgreSQL 15 database
- **warehouse-web**: Next.js application

## Configuration Details

### PostgreSQL
- Port: 5436 (external) → 5432 (internal)
- User: warehouseuser
- Password: warehouse2024!
- Database: warehouse_rental
- Volume: warehouse-data

### Web Application
- Port: 3010 (external) → 3000 (internal)
- DATABASE_URL: postgresql://warehouseuser:warehouse2024%21@141.164.60.51:5436/warehouse_rental?schema=public
- NEXTAUTH_URL: http://141.164.60.51:3010
- NODE_ENV: production

## Deployment Commands

### Start Containers
```bash
./deploy-podman.sh
```

### Check Status
```bash
podman ps | grep warehouse
podman logs warehouse-web
podman logs warehouse-postgres
```

### Stop Containers
```bash
podman stop warehouse-web warehouse-postgres
```

### Restart Containers
```bash
podman restart warehouse-web warehouse-postgres
```

## Network Configuration
- UFW firewall rules configured for ports 3010 and 5436
- iptables FORWARD rules configured for container traffic
- Rules saved with netfilter-persistent

## Key Technical Solutions
1. **Podman Networking**: Bypassed podman-compose DNS issues by using external IP (141.164.60.51)
2. **URL Encoding**: Special characters in password URL-encoded (`!` → `%21`)
3. **Firewall**: Added UFW and iptables rules for container port access
4. **Port Selection**: Used non-standard ports (5436, 3010) to avoid conflicts with existing projects

## Database Migrations
✅ All Prisma migrations applied successfully
- Initial schema created
- Tables: User, StorageUnit, StorageType, Reservation, Customer

## Next Steps
- [ ] Configure domain (box.one-q.xyz) to point to 141.164.60.51:3010
- [ ] Setup reverse proxy (Nginx/Caddy) for clean domain access
- [ ] Configure SSL certificate for HTTPS
- [ ] Update NEXTAUTH_SECRET to secure production value
- [ ] Setup monitoring and logging
- [ ] Configure automated backups for PostgreSQL

## Troubleshooting

### Check application logs
```bash
ssh root@141.164.60.51 'podman logs warehouse-web --tail 50'
```

### Check database connection
```bash
ssh root@141.164.60.51 'podman exec warehouse-postgres psql -U warehouseuser -d warehouse_rental -c "SELECT 1"'
```

### Restart if needed
```bash
ssh root@141.164.60.51 'cd /path/to/warehouse-rental && ./deploy-podman.sh'
```

## Important Notes
- Other server projects (commerce, jump-platform, starpick) remain unaffected
- Application uses standalone Next.js build with dynamic rendering
- Database seeding script has minor tsx dependency issue (non-critical)
