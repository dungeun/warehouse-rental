#!/bin/bash

# 서버 초기 설정 스크립트
# 사용법: ssh root@141.164.60.51 'bash -s' < server-setup.sh

set -e

echo "🔧 서버 초기 설정 시작..."

# 색상 정의
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}1. 시스템 업데이트...${NC}"
apt-get update
apt-get upgrade -y

echo -e "${YELLOW}2. 필요한 패키지 설치...${NC}"
# Podman 설치
apt-get install -y \
  podman \
  python3-pip \
  git \
  curl \
  vim \
  ufw

# podman-compose 설치
pip3 install podman-compose

echo -e "${YELLOW}3. 방화벽 설정...${NC}"
# UFW 방화벽 설정
ufw --force enable

# HTTP, HTTPS, 커스텀 포트 허용
ufw allow 3000/tcp
ufw allow 5432/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 22/tcp

ufw reload

echo -e "${YELLOW}4. Podman 서비스 활성화...${NC}"
systemctl enable podman.socket
systemctl start podman.socket

echo -e "${YELLOW}5. 프로젝트 디렉토리 생성...${NC}"
mkdir -p /opt/warehouse-rental
cd /opt/warehouse-rental

echo -e "${GREEN}✅ 서버 초기 설정 완료!${NC}"
echo ""
echo "다음 단계:"
echo "1. 로컬에서 deploy.sh 실행: ./deploy.sh"
echo "2. 또는 수동으로 파일 전송 후 podman-compose up -d"
