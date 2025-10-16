import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// 창고 유닛 생성
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    // 관리자 권한 확인
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: '권한이 없습니다' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { name, size, type, description, features, pricePerMonth } = body

    // 필수 필드 검증
    if (!name || !size || !type || !pricePerMonth) {
      return NextResponse.json(
        { error: '필수 항목을 모두 입력해주세요' },
        { status: 400 }
      )
    }

    // 가격 검증
    if (pricePerMonth < 0) {
      return NextResponse.json(
        { error: '가격은 0보다 커야 합니다' },
        { status: 400 }
      )
    }

    // 창고 유닛 생성
    const unit = await prisma.storageUnit.create({
      data: {
        name,
        size,
        type,
        description: description || '',
        features: features || [],
        pricePerMonth: parseInt(pricePerMonth),
        isAvailable: true,
      },
    })

    return NextResponse.json(unit, { status: 201 })
  } catch (error) {
    console.error('Storage unit creation error:', error)
    return NextResponse.json(
      { error: '창고 유닛 생성 중 오류가 발생했습니다' },
      { status: 500 }
    )
  }
}
