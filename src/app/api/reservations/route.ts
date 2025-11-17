import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// POST /api/reservations - 예약 생성
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: '로그인이 필요합니다' },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { error: '사용자를 찾을 수 없습니다' },
        { status: 404 }
      )
    }

    const body = await request.json()
    const { storageUnitId, startDate, months, purpose, paymentMethod } = body

    // 유효성 검사
    if (!storageUnitId || !startDate || !months) {
      return NextResponse.json(
        { error: '필수 정보가 누락되었습니다' },
        { status: 400 }
      )
    }

    // 창고 유닛 조회
    const storageUnit = await prisma.storageUnit.findUnique({
      where: { id: storageUnitId },
      include: {
        pricingRules: {
          where: {
            minMonths: { lte: months },
            OR: [
              { maxMonths: { gte: months } },
              { maxMonths: null },
            ],
          },
          orderBy: { minMonths: 'desc' },
          take: 1,
        },
      },
    })

    if (!storageUnit) {
      return NextResponse.json(
        { error: '창고를 찾을 수 없습니다' },
        { status: 404 }
      )
    }

    if (!storageUnit.isAvailable) {
      return NextResponse.json(
        { error: '현재 예약할 수 없는 창고입니다' },
        { status: 400 }
      )
    }

    // 가격 계산
    const pricingRule = storageUnit.pricingRules[0]
    const discountRate = pricingRule?.discountRate || 0
    const monthlyPrice = Math.round(storageUnit.pricePerMonth * (1 - discountRate))
    const totalPrice = monthlyPrice * months

    // 종료일 계산
    const start = new Date(startDate)
    const end = new Date(start)
    end.setMonth(end.getMonth() + months)

    // 예약 생성
    const reservation = await prisma.reservation.create({
      data: {
        userId: user.id,
        storageUnitId,
        startDate: start,
        endDate: end,
        months,
        monthlyPrice,
        totalPrice,
        discountRate,
        purpose: purpose || null,
        paymentMethod: paymentMethod || '현금', // 기본값: 현금
        status: 'PENDING',
        isPaid: false,
      },
      include: {
        storageUnit: {
          select: {
            name: true,
            size: true,
            type: true,
          },
        },
      },
    })

    return NextResponse.json({
      message: '예약이 생성되었습니다',
      reservation,
    })
  } catch (error) {
    console.error('Reservation creation error:', error)
    return NextResponse.json(
      { error: '예약 생성에 실패했습니다' },
      { status: 500 }
    )
  }
}

// GET /api/reservations - 내 예약 목록
export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: '로그인이 필요합니다' },
        { status: 401 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { error: '사용자를 찾을 수 없습니다' },
        { status: 404 }
      )
    }

    const reservations = await prisma.reservation.findMany({
      where: { userId: user.id },
      include: {
        storageUnit: {
          select: {
            name: true,
            size: true,
            type: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(reservations)
  } catch (error) {
    console.error('Reservations fetch error:', error)
    return NextResponse.json(
      { error: '예약 목록을 불러오는데 실패했습니다' },
      { status: 500 }
    )
  }
}
