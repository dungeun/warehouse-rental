import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/storage-units/availability - 창고별 예약 가능 현황
export async function GET(request: NextRequest) {
  try {
    // 쿼리 파라미터에서 년월 가져오기
    const searchParams = request.nextUrl.searchParams
    const year = searchParams.get('year')
    const month = searchParams.get('month')

    if (!year || !month) {
      return NextResponse.json(
        { error: '년도와 월을 지정해주세요' },
        { status: 400 }
      )
    }

    // 해당 월의 시작일과 종료일 계산
    const startDate = new Date(parseInt(year), parseInt(month) - 1, 1)
    const endDate = new Date(parseInt(year), parseInt(month), 0, 23, 59, 59, 999)

    // 모든 창고 조회
    const storageUnitsRaw = await prisma.storageUnit.findMany({
      orderBy: { name: 'asc' },
    })

    // 필드명 매핑 (pricePerMonth -> monthlyPrice)
    const storageUnits = storageUnitsRaw.map((unit) => ({
      ...unit,
      monthlyPrice: unit.pricePerMonth,
    }))

    // 해당 월에 활성화된 예약 조회
    const reservations = await prisma.reservation.findMany({
      where: {
        OR: [
          {
            startDate: {
              gte: startDate,
              lte: endDate,
            },
          },
          {
            endDate: {
              gte: startDate,
              lte: endDate,
            },
          },
          {
            AND: [
              { startDate: { lte: startDate } },
              { endDate: { gte: endDate } },
            ],
          },
        ],
        status: {
          in: ['PENDING', 'CONFIRMED', 'APPROVED'],
        },
      },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        startDate: 'asc',
      },
    })

    // 창고별, 날짜별로 예약 그룹화
    const availabilityByUnit: Record<
      string,
      Record<string, typeof reservations>
    > = {}

    storageUnits.forEach((unit) => {
      availabilityByUnit[unit.id] = {}

      const unitReservations = reservations.filter(
        (r) => r.storageUnitId === unit.id
      )

      unitReservations.forEach((reservation) => {
        const start = new Date(reservation.startDate)
        const end = new Date(reservation.endDate)

        // 예약 기간 내의 모든 날짜에 예약 추가
        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
          // 해당 월 범위 내의 날짜만 포함
          if (d >= startDate && d <= endDate) {
            const dateKey = d.toISOString().split('T')[0]
            if (!availabilityByUnit[unit.id][dateKey]) {
              availabilityByUnit[unit.id][dateKey] = []
            }
            availabilityByUnit[unit.id][dateKey].push(reservation)
          }
        }
      })
    })

    return NextResponse.json({
      year: parseInt(year),
      month: parseInt(month),
      storageUnits,
      availabilityByUnit,
      totalReservations: reservations.length,
    })
  } catch (error) {
    console.error('Availability data fetch error:', error)
    return NextResponse.json(
      { error: '예약 가능 현황을 불러오는데 실패했습니다' },
      { status: 500 }
    )
  }
}
