import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { prisma } from '@/lib/prisma'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'

// Force dynamic rendering - don't statically generate this page
export const dynamic = 'force-dynamic'

export default async function ReservationsManagement() {
  // 실제 데이터 가져오기
  const reservations = await prisma.reservation.findMany({
    include: {
      user: true,
      storageUnit: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  const stats = {
    total: reservations.length,
    pending: reservations.filter(r => r.status === 'PENDING').length,
    confirmed: reservations.filter(r => r.status === 'CONFIRMED').length,
    totalAmount: reservations.reduce((sum, r) => sum + r.totalPrice, 0),
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'CONFIRMED':
        return <Badge className="bg-green-500">승인됨</Badge>
      case 'PENDING':
        return <Badge variant="secondary">대기중</Badge>
      case 'CANCELLED':
        return <Badge variant="destructive">취소됨</Badge>
      case 'COMPLETED':
        return <Badge variant="outline">완료됨</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">예약 관리</h1>
          <p className="text-muted-foreground">
            고객 예약을 확인하고 관리하세요
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">전체 예약</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}건</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">대기중</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}건</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">승인됨</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.confirmed}건</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">총 예약 금액</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.totalAmount.toLocaleString()}원
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reservations Table */}
      <Card>
        <CardHeader>
          <CardTitle>예약 목록</CardTitle>
        </CardHeader>
        <CardContent>
          {reservations.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              예약 내역이 없습니다
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>고객명</TableHead>
                  <TableHead>창고</TableHead>
                  <TableHead>시작일</TableHead>
                  <TableHead>종료일</TableHead>
                  <TableHead>개월 수</TableHead>
                  <TableHead>금액</TableHead>
                  <TableHead>결제</TableHead>
                  <TableHead>상태</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reservations.map((reservation) => (
                  <TableRow key={reservation.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">
                          {reservation.user.name || reservation.user.email}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {reservation.user.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>{reservation.storageUnit.name}</TableCell>
                    <TableCell>
                      {format(new Date(reservation.startDate), 'yyyy-MM-dd', { locale: ko })}
                    </TableCell>
                    <TableCell>
                      {format(new Date(reservation.endDate), 'yyyy-MM-dd', { locale: ko })}
                    </TableCell>
                    <TableCell>{reservation.months}개월</TableCell>
                    <TableCell>{reservation.totalPrice.toLocaleString()}원</TableCell>
                    <TableCell>
                      {reservation.isPaid ? (
                        <Badge className="bg-green-500">완료</Badge>
                      ) : (
                        <Badge variant="secondary">미결제</Badge>
                      )}
                    </TableCell>
                    <TableCell>{getStatusBadge(reservation.status)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
