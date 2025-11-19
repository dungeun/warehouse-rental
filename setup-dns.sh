#!/bin/bash
set -e

echo "=== PowerDNS Setup for da-rak.kr ==="

# Configuration
DOMAIN="da-rak.kr"
SERVER_IP="141.164.60.51"

# PowerDNS가 설치되어 있는지 확인
if ! command -v pdnsutil &> /dev/null; then
    echo "PowerDNS가 설치되어 있지 않습니다."
    echo "PowerDNS 설치가 필요합니다."
    exit 1
fi

echo "1. 도메인 존 생성 (이미 존재하면 건너뜀)..."
pdnsutil create-zone ${DOMAIN} 2>/dev/null || echo "Zone already exists or error creating zone"

echo ""
echo "2. A 레코드 추가..."
# 기존 레코드 삭제 (있을 경우)
pdnsutil delete-rrset ${DOMAIN} @ A 2>/dev/null || true
pdnsutil delete-rrset ${DOMAIN} www A 2>/dev/null || true

# 새 레코드 추가
pdnsutil add-record ${DOMAIN} @ A ${SERVER_IP}
pdnsutil add-record ${DOMAIN} www A ${SERVER_IP}

echo ""
echo "3. NS 레코드 확인..."
pdnsutil list-zone ${DOMAIN} | grep NS || echo "NS 레코드 확인 필요"

echo ""
echo "4. 존 검증..."
pdnsutil check-zone ${DOMAIN}

echo ""
echo "5. DNS 캐시 초기화..."
pdnsutil rectify-zone ${DOMAIN}

echo ""
echo "=== DNS 레코드 확인 ==="
pdnsutil list-zone ${DOMAIN}

echo ""
echo "=== DNS 설정 완료 ==="
echo "다음 명령으로 DNS 확인:"
echo "  dig @${SERVER_IP} ${DOMAIN}"
echo "  dig @${SERVER_IP} www.${DOMAIN}"
echo ""
echo "외부 DNS 전파 확인 (몇 분 소요):"
echo "  nslookup ${DOMAIN}"
echo "  nslookup www.${DOMAIN}"
