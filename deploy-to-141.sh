#!/bin/bash
set -e

echo "=== Warehouse Rental Deployment to 141 Server ==="

# Configuration
SERVER_IP="141.164.60.51"
SERVER_USER="root"
DEPLOY_DIR="/root/warehouse-rental"
DOMAIN="da-rak.kr"

echo "1. 프로젝트 파일을 서버로 전송..."
rsync -avz --exclude 'node_modules' \
  --exclude '.next' \
  --exclude '.git' \
  --exclude 'test-results' \
  --exclude 'playwright-report' \
  ./ ${SERVER_USER}@${SERVER_IP}:${DEPLOY_DIR}/

echo ""
echo "2. 서버에서 배포 스크립트 실행..."
ssh ${SERVER_USER}@${SERVER_IP} << 'ENDSSH'
cd /root/warehouse-rental

# Podman 이미지 빌드
echo "Building Docker image with Podman..."
podman build -t warehouse-rental_web:latest .

# Podman Compose로 배포
echo "Deploying with Podman Compose..."
podman-compose down || true
podman-compose up -d

# 컨테이너 상태 확인
echo ""
echo "=== Container Status ==="
podman ps | grep warehouse

# 로그 확인
echo ""
echo "=== Application Logs (last 20 lines) ==="
sleep 5
podman logs warehouse-rental_web_1 2>&1 | tail -20

echo ""
echo "=== Deployment Complete ==="
echo "Application URL: http://141.164.60.51:3010"
echo "Domain URL: https://da-rak.kr (after DNS configuration)"
ENDSSH

echo ""
echo "3. Nginx 설정 복사..."
scp nginx.conf ${SERVER_USER}@${SERVER_IP}:/etc/nginx/sites-available/da-rak.kr

echo ""
echo "4. Nginx 설정 활성화 및 재시작..."
ssh ${SERVER_USER}@${SERVER_IP} << 'ENDSSH'
# Nginx 설정 심볼릭 링크 생성
ln -sf /etc/nginx/sites-available/da-rak.kr /etc/nginx/sites-enabled/da-rak.kr

# Nginx 설정 테스트
nginx -t

# Nginx 재시작
systemctl reload nginx || systemctl restart nginx

echo "Nginx configured for da-rak.kr"
ENDSSH

echo ""
echo "=== PowerDNS 설정 안내 ==="
echo "PowerDNS에서 다음 레코드를 추가하세요:"
echo ""
echo "A Record:"
echo "  da-rak.kr.        IN  A  141.164.60.51"
echo "  www.da-rak.kr.    IN  A  141.164.60.51"
echo ""
echo "또는 PowerDNS API 사용:"
echo "  pdnsutil add-record da-rak.kr @ A 141.164.60.51"
echo "  pdnsutil add-record da-rak.kr www A 141.164.60.51"
echo ""
echo "=== SSL 인증서 발급 안내 ==="
echo "SSL 인증서를 발급하려면 서버에서 다음 명령 실행:"
echo "  certbot --nginx -d da-rak.kr -d www.da-rak.kr"
echo ""
echo "=== Deployment Summary ==="
echo "✅ 프로젝트 파일 전송 완료"
echo "✅ Podman 컨테이너 실행 완료"
echo "✅ Nginx 설정 완료"
echo "⏳ DNS 설정 필요 (PowerDNS)"
echo "⏳ SSL 인증서 발급 필요 (Certbot)"
