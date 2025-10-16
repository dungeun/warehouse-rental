# 창고 임대 서비스 (Warehouse Rental Service)

알파박스 스타일의 창고 임대 예약 시스템

## 기술 스택

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Form Management**: React Hook Form + Zod
- **Date Handling**: date-fns

## 주요 기능

### 사용자 기능
- ✅ 회원가입/로그인 (이메일/비밀번호)
- ✅ 창고 목록 조회 및 상세 정보
- ✅ 실시간 예약 가능 여부 확인
- ✅ 기간별 가격 계산 (할인 정책 적용)
- ✅ 온라인 예약 및 결제
- ✅ 예약 내역 조회 및 관리

### 관리자 기능
- ✅ 창고 유닛 관리 (추가/수정/삭제)
- ✅ 가격 정책 설정
- ✅ 예약 현황 관리
- ✅ 사용자 관리
- ✅ 사이트 설정 관리

## 데이터베이스 스키마

### 주요 모델

#### User
- 사용자 계정 정보
- 역할: USER, ADMIN

#### StorageUnit
- 창고 유닛 정보
- 타입: INDOOR (실내), OUTDOOR (실외)
- 크기, 가격, 특징 등

#### PricingRule
- 기간별 가격 정책
- 최소/최대 계약 개월 수
- 할인율 설정

#### Reservation
- 예약 정보
- 상태: PENDING, CONFIRMED, CANCELLED, COMPLETED
- 가격 계산 및 결제 정보

## 프로젝트 구조

```
warehouse-rental/
├── prisma/
│   └── schema.prisma          # 데이터베이스 스키마
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/           # 인증 관련 페이지
│   │   ├── (main)/           # 메인 사이트
│   │   ├── admin/            # 관리자 대시보드
│   │   └── api/              # API Routes
│   ├── components/           # React 컴포넌트
│   │   ├── ui/              # 재사용 가능한 UI 컴포넌트
│   │   ├── layout/          # 레이아웃 컴포넌트
│   │   └── features/        # 기능별 컴포넌트
│   ├── lib/                 # 유틸리티 함수
│   │   ├── prisma.ts       # Prisma 클라이언트
│   │   └── auth.ts         # 인증 설정
│   └── types/              # TypeScript 타입 정의
└── public/                 # 정적 파일
```

## 시작하기

### 사전 요구사항

- Node.js 18.0 이상
- PostgreSQL 14 이상
- npm 또는 yarn

### 설치

1. 저장소 클론 및 의존성 설치
```bash
cd warehouse-rental
npm install
```

2. 환경 변수 설정
```bash
cp .env.example .env
```

`.env` 파일에 다음 변수 설정:
```
DATABASE_URL="postgresql://user:password@localhost:5432/warehouse_rental"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

3. 데이터베이스 마이그레이션
```bash
npx prisma migrate dev --name init
npx prisma generate
```

4. 시드 데이터 생성 (선택사항)
```bash
npm run seed
```

5. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 예약 시스템 로직

### 가격 계산

1. 기본 월 임대료 조회 (StorageUnit.pricePerMonth)
2. 계약 기간에 따른 할인 정책 적용 (PricingRule)
3. 총 임대료 = 월 임대료 × 계약 개월 수 × (1 - 할인율)

### 예약 가능 여부 확인

```typescript
// 특정 창고의 특정 기간 예약 가능 여부
function checkAvailability(storageUnitId, startDate, endDate) {
  // 해당 기간에 겹치는 활성화된 예약이 있는지 확인
  // 상태가 CONFIRMED인 예약만 고려
}
```

## API 엔드포인트

### 공개 API
- `GET /api/storage-units` - 창고 목록 조회
- `GET /api/storage-units/[id]` - 창고 상세 정보
- `POST /api/reservations/check-availability` - 예약 가능 여부 확인
- `POST /api/reservations/calculate-price` - 가격 계산

### 인증 필요 API
- `POST /api/reservations` - 예약 생성
- `GET /api/reservations/my` - 내 예약 목록
- `PATCH /api/reservations/[id]` - 예약 수정
- `DELETE /api/reservations/[id]` - 예약 취소

### 관리자 전용 API
- `POST /api/admin/storage-units` - 창고 생성
- `PUT /api/admin/storage-units/[id]` - 창고 수정
- `DELETE /api/admin/storage-units/[id]` - 창고 삭제
- `GET /api/admin/reservations` - 전체 예약 목록
- `PATCH /api/admin/reservations/[id]/status` - 예약 상태 변경

## 배포

### Vercel 배포

1. Vercel에 프로젝트 연결
2. 환경 변수 설정
3. PostgreSQL 데이터베이스 연결 (Vercel Postgres 또는 외부 DB)

```bash
npm run build
```

## 개발 가이드

### 코드 스타일
- ESLint + Prettier 사용
- TypeScript strict mode
- Tailwind CSS 유틸리티 클래스 사용

### 커밋 컨벤션
- feat: 새로운 기능
- fix: 버그 수정
- docs: 문서 수정
- style: 코드 스타일 변경
- refactor: 리팩토링
- test: 테스트 추가
- chore: 빌드/설정 변경

## 라이센스

MIT

## 문의

문제가 있거나 제안사항이 있으시면 이슈를 생성해주세요.
