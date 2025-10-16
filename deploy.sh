#!/bin/bash

# 배포 스크립트
# 사용법: ./deploy.sh

set -e

echo "🚀 창고렌탈 시스템 배포 시작..."

SERVER_IP="141.164.60.51"
SERVER_USER="root"
PROJECT_NAME="warehouse-rental"
DEPLOY_DIR="/opt/${PROJECT_NAME}"

# 색상 정의
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}📦 1. 로컬 빌드 테스트 중...${NC}"
npm run build

echo -e "${YELLOW}📤 2. 서버로 파일 전송 중...${NC}"
# 서버에 디렉토리 생성
ssh ${SERVER_USER}@${SERVER_IP} "mkdir -p ${DEPLOY_DIR}"

# 프로젝트 파일 복사 (node_modules 제외)
rsync -avz --progress \
  --exclude 'node_modules' \
  --exclude '.next' \
  --exclude '.git' \
  --exclude '.env.local' \
  --exclude '.env' \
  ./ ${SERVER_USER}@${SERVER_IP}:${DEPLOY_DIR}/

echo -e "${YELLOW}🐳 3. 서버에서 컨테이너 구성 중...${NC}"
ssh ${SERVER_USER}@${SERVER_IP} << 'ENDSSH'
cd /opt/warehouse-rental

# Podman이 설치되어 있는지 확인
if ! command -v podman &> /dev/null; then
    echo "Podman 설치 중..."
    dnf install -y podman podman-compose
fi

# 기존 컨테이너 중지 및 제거
echo "기존 컨테이너 정리 중..."
podman-compose down 2>/dev/null || true

# 이미지 빌드
echo "이미지 빌드 중..."
podman-compose build

# 컨테이너 시작
echo "컨테이너 시작 중..."
podman-compose up -d

# 컨테이너 상태 확인
echo "컨테이너 상태:"
podman-compose ps

# 로그 확인
echo "웹 컨테이너 로그 (최근 20줄):"
podman logs --tail=20 warehouse-web

ENDSSH

echo -e "${GREEN}✅ 배포 완료!${NC}"
echo -e "${GREEN}🌐 웹사이트: http://${SERVER_IP}:3010${NC}"
echo ""
echo "로그 확인: ssh ${SERVER_USER}@${SERVER_IP} 'podman logs -f warehouse-web'"
echo "컨테이너 상태: ssh ${SERVER_USER}@${SERVER_IP} 'podman-compose ps'"
