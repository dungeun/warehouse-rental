import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// 창고 유닛 수정
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    // 관리자 권한 확인
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: '권한이 없습니다' },
        { status: 403 }
      )
    }

    const { id } = await params
    const body = await request.json()
    const { name, size, type, description, features, pricePerMonth } = body

    // 창고 유닛 존재 확인
    const existingUnit = await prisma.storageUnit.findUnique({
      where: { id },
    })

    if (!existingUnit) {
      return NextResponse.json(
        { error: '창고 유닛을 찾을 수 없습니다' },
        { status: 404 }
      )
    }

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

    // 창고 유닛 수정
    const unit = await prisma.storageUnit.update({
      where: { id },
      data: {
        name,
        size,
        type,
        description: description || '',
        features: features || [],
        pricePerMonth: parseInt(pricePerMonth),
      },
    })

    return NextResponse.json(unit, { status: 200 })
  } catch (error) {
    console.error('Storage unit update error:', error)
    return NextResponse.json(
      { error: '창고 유닛 수정 중 오류가 발생했습니다' },
      { status: 500 }
    )
  }
}

// 창고 유닛 삭제
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    // 관리자 권한 확인
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: '권한이 없습니다' },
        { status: 403 }
      )
    }

    const { id } = await params

    // 창고 유닛 존재 확인
    const unit = await prisma.storageUnit.findUnique({
      where: { id },
      include: {
        reservations: {
          where: {
            status: {
              in: ['PENDING', 'CONFIRMED'],
            },
          },
        },
      },
    })

    if (!unit) {
      return NextResponse.json(
        { error: '창고 유닛을 찾을 수 없습니다' },
        { status: 404 }
      )
    }

    // 활성 예약이 있는지 확인
    if (unit.reservations.length > 0) {
      return NextResponse.json(
        { error: '활성 예약이 있는 창고는 삭제할 수 없습니다' },
        { status: 400 }
      )
    }

    // 창고 유닛 삭제
    await prisma.storageUnit.delete({
      where: { id },
    })

    return NextResponse.json(
      { message: '창고 유닛이 삭제되었습니다' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Storage unit deletion error:', error)
    return NextResponse.json(
      { error: '창고 유닛 삭제 중 오류가 발생했습니다' },
      { status: 500 }
    )
  }
}
