import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { prisma } from '@/lib/prisma'
import { format, startOfMonth, endOfMonth } from 'date-fns'
import { ko } from 'date-fns/locale'

// Force dynamic rendering - don't statically generate this page
export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  // 실제 데이터 가져오기
  const [storageUnits, reservations, users] = await Promise.all([
    prisma.storageUnit.findMany(),
    prisma.reservation.findMany({
      include: {
        user: true,
        storageUnit: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 4,
    }),
    prisma.user.findMany({
      where: {
        createdAt: {
          gte: startOfMonth(new Date()),
          lte: endOfMonth(new Date()),
        },
      },
    }),
  ])

  // 이번 달 예약만 필터링
  const thisMonthReservations = await prisma.reservation.findMany({
    where: {
      createdAt: {
        gte: startOfMonth(new Date()),
        lte: endOfMonth(new Date()),
      },
    },
  })

  // 통계 계산
  const stats = {
    totalUnits: storageUnits.length,
    occupiedUnits: storageUnits.filter(u => !u.isAvailable).length,
    totalReservations: thisMonthReservations.length,
    pendingReservations: thisMonthReservations.filter(r => r.status === 'PENDING').length,
    monthlyRevenue: thisMonthReservations
      .filter(r => r.isPaid)
      .reduce((sum, r) => sum + r.totalPrice, 0),
    newCustomers: users.length,
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'CONFIRMED':
        return <Badge className="bg-green-500">승인됨</Badge>
      case 'PENDING':
        return <Badge variant="secondary">대기중</Badge>
      case 'CANCELLED':
        return <Badge variant="destructive">취소됨</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">대시보드</h1>
        <p className="text-muted-foreground">
          창고렌탈 시스템 관리 현황을 확인하세요
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 창고 수</CardTitle>
            <svg
              className="h-4 w-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUnits}개</div>
            <p className="text-xs text-muted-foreground">
              사용중: {stats.occupiedUnits}개
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 예약</CardTitle>
            <svg
              className="h-4 w-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalReservations}건</div>
            <p className="text-xs text-muted-foreground">
              대기중: {stats.pendingReservations}건
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">이번 달 매출</CardTitle>
            <svg
              className="h-4 w-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.monthlyRevenue.toLocaleString()}원
            </div>
            <p className="text-xs text-muted-foreground">
              신규 고객: {stats.newCustomers}명
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Reservations */}
      <Card>
        <CardHeader>
          <CardTitle>최근 예약</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reservations.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                예약 내역이 없습니다
              </p>
            ) : (
              reservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="space-y-1">
                    <p className="font-medium">{reservation.user.name || reservation.user.email}</p>
                    <p className="text-sm text-muted-foreground">
                      {reservation.storageUnit.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      시작일: {format(new Date(reservation.startDate), 'yyyy-MM-dd', { locale: ko })}
                    </p>
                  </div>
                  {getStatusBadge(reservation.status)}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
