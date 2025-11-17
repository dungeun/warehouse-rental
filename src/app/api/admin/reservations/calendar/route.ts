import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET /api/admin/reservations/calendar - 날짜별 예약 현황
export async function GET(request: NextRequest) {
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

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: '관리자 권한이 필요합니다' },
        { status: 403 }
      )
    }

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

    // 해당 월에 활성화된 예약 조회 (시작일 또는 종료일이 해당 월에 포함되는 경우)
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
        storageUnit: {
          select: {
            id: true,
            name: true,
            size: true,
            type: true,
          },
        },
      },
      orderBy: {
        startDate: 'asc',
      },
    })

    // 날짜별로 그룹화
    const reservationsByDate: Record<string, typeof reservations> = {}

    reservations.forEach((reservation) => {
      const start = new Date(reservation.startDate)
      const end = new Date(reservation.endDate)

      // 예약 기간 내의 모든 날짜에 예약 추가
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        // 해당 월 범위 내의 날짜만 포함
        if (d >= startDate && d <= endDate) {
          const dateKey = d.toISOString().split('T')[0]
          if (!reservationsByDate[dateKey]) {
            reservationsByDate[dateKey] = []
          }
          reservationsByDate[dateKey].push(reservation)
        }
      }
    })

    // 창고별 예약 상태
    const storageUnits = await prisma.storageUnit.findMany({
      orderBy: { name: 'asc' },
    })

    const storageUnitStatus = storageUnits.map((unit) => {
      const unitReservations = reservations.filter(
        (r) => r.storageUnitId === unit.id
      )
      return {
        ...unit,
        isReserved: unitReservations.length > 0,
        reservationCount: unitReservations.length,
        reservations: unitReservations,
      }
    })

    return NextResponse.json({
      year: parseInt(year),
      month: parseInt(month),
      reservationsByDate,
      storageUnitStatus,
      totalReservations: reservations.length,
    })
  } catch (error) {
    console.error('Calendar data fetch error:', error)
    return NextResponse.json(
      { error: '달력 데이터를 불러오는데 실패했습니다' },
      { status: 500 }
    )
  }
}
