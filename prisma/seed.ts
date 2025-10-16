import { PrismaClient, StorageType } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 데이터베이스 시딩 시작...')

  // 테스트 계정 생성
  const adminPassword = await bcrypt.hash('admin123', 10)
  const userPassword = await bcrypt.hash('user123', 10)

  // 관리자 계정
  const admin = await prisma.user.upsert({
    where: { email: 'admin@test.com' },
    update: {},
    create: {
      email: 'admin@test.com',
      name: '관리자',
      password: adminPassword,
      role: 'ADMIN',
      phone: '010-1234-5678',
    },
  })
  console.log('✅ 관리자 계정 생성:', admin.email)

  // 일반 회원 계정
  const user = await prisma.user.upsert({
    where: { email: 'user@test.com' },
    update: {},
    create: {
      email: 'user@test.com',
      name: '홍길동',
      password: userPassword,
      role: 'USER',
      phone: '010-9876-5432',
    },
  })
  console.log('✅ 일반 회원 계정 생성:', user.email)

  // 창고 유닛 생성
  const storageUnits = [
    {
      name: '소형 보관함 (1평)',
      size: '1평',
      type: StorageType.INDOOR,
      description: '우체국 5호 박스 기준 약 20개 보관 가능',
      features: ['항온항습', '24시간 출입', 'CCTV', '개인 자물쇠'],
      pricePerMonth: 100000,
      isAvailable: true,
    },
    {
      name: '중형 보관함 (2평)',
      size: '2평',
      type: StorageType.INDOOR,
      description: '우체국 5호 박스 기준 약 40개 보관 가능',
      features: ['항온항습', '24시간 출입', 'CCTV', '개인 자물쇠'],
      pricePerMonth: 180000,
      isAvailable: true,
    },
    {
      name: '대형 보관함 (3평)',
      size: '3평',
      type: StorageType.INDOOR,
      description: '우체국 5호 박스 기준 약 60개 보관 가능',
      features: ['항온항습', '24시간 출입', 'CCTV', '개인 자물쇠'],
      pricePerMonth: 250000,
      isAvailable: true,
    },
    {
      name: '특대형 보관함 (5평)',
      size: '5평',
      type: StorageType.INDOOR,
      description: '우체국 5호 박스 기준 약 100개 보관 가능',
      features: ['항온항습', '24시간 출입', 'CCTV', '개인 자물쇠', '무료 주차'],
      pricePerMonth: 400000,
      isAvailable: true,
    },
    {
      name: '실외 컨테이너 (10평)',
      size: '10평',
      type: StorageType.OUTDOOR,
      description: '차량 직접 접근 가능, 대형 물품 보관',
      features: ['24시간 출입', 'CCTV', '차량 접근', '개인 자물쇠'],
      pricePerMonth: 600000,
      isAvailable: true,
    },
  ]

  for (const unit of storageUnits) {
    const created = await prisma.storageUnit.upsert({
      where: { id: unit.name },
      update: {},
      create: unit,
    })
    console.log('✅ 창고 유닛 생성:', created.name)
  }

  // 가격 정책 생성
  const allUnits = await prisma.storageUnit.findMany()

  for (const unit of allUnits) {
    // 1개월 - 기본 가격
    await prisma.pricingRule.upsert({
      where: {
        storageUnitId_minMonths: {
          storageUnitId: unit.id,
          minMonths: 1
        }
      },
      update: {},
      create: {
        storageUnitId: unit.id,
        minMonths: 1,
        maxMonths: 2,
        discountRate: 0,
      },
    })

    // 3개월 - 5% 할인
    await prisma.pricingRule.upsert({
      where: {
        storageUnitId_minMonths: {
          storageUnitId: unit.id,
          minMonths: 3
        }
      },
      update: {},
      create: {
        storageUnitId: unit.id,
        minMonths: 3,
        maxMonths: 5,
        discountRate: 0.05,
      },
    })

    // 6개월 - 10% 할인
    await prisma.pricingRule.upsert({
      where: {
        storageUnitId_minMonths: {
          storageUnitId: unit.id,
          minMonths: 6
        }
      },
      update: {},
      create: {
        storageUnitId: unit.id,
        minMonths: 6,
        maxMonths: 11,
        discountRate: 0.1,
      },
    })

    // 12개월 - 15% 할인
    await prisma.pricingRule.upsert({
      where: {
        storageUnitId_minMonths: {
          storageUnitId: unit.id,
          minMonths: 12
        }
      },
      update: {},
      create: {
        storageUnitId: unit.id,
        minMonths: 12,
        maxMonths: null,
        discountRate: 0.15,
      },
    })
  }
  console.log('✅ 가격 정책 생성 완료')

  console.log('\n🎉 시딩 완료!')
  console.log('\n📝 테스트 계정:')
  console.log('  관리자: admin@test.com / admin123')
  console.log('  일반회원: user@test.com / user123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
