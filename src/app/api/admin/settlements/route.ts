import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET /api/admin/settlements - 월별 정산 데이터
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

    // 해당 월에 생성된 예약 조회
    const reservations = await prisma.reservation.findMany({
      where: {
        createdAt: {
          gte: startDate,
          lte: endDate,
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
            name: true,
            size: true,
            type: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // 통계 계산
    const totalReservations = reservations.length
    const totalRevenue = reservations.reduce((sum, r) => sum + r.totalPrice, 0)
    const paidRevenue = reservations
      .filter((r) => r.isPaid)
      .reduce((sum, r) => sum + r.totalPrice, 0)
    const unpaidRevenue = totalRevenue - paidRevenue

    // 결제 방법별 통계
    const cashRevenue = reservations
      .filter((r) => r.paymentMethod === '현금')
      .reduce((sum, r) => sum + r.totalPrice, 0)
    const cardRevenue = reservations
      .filter((r) => r.paymentMethod === '카드')
      .reduce((sum, r) => sum + r.totalPrice, 0)

    // 상태별 통계
    const statusStats = {
      PENDING: reservations.filter((r) => r.status === 'PENDING').length,
      CONFIRMED: reservations.filter((r) => r.status === 'CONFIRMED').length,
      APPROVED: reservations.filter((r) => r.status === 'APPROVED').length,
      REJECTED: reservations.filter((r) => r.status === 'REJECTED').length,
      CANCELLED: reservations.filter((r) => r.status === 'CANCELLED').length,
      COMPLETED: reservations.filter((r) => r.status === 'COMPLETED').length,
    }

    return NextResponse.json({
      year: parseInt(year),
      month: parseInt(month),
      statistics: {
        totalReservations,
        totalRevenue,
        paidRevenue,
        unpaidRevenue,
        cashRevenue,
        cardRevenue,
        statusStats,
      },
      reservations,
    })
  } catch (error) {
    console.error('Settlement fetch error:', error)
    return NextResponse.json(
      { error: '정산 데이터를 불러오는데 실패했습니다' },
      { status: 500 }
    )
  }
}
