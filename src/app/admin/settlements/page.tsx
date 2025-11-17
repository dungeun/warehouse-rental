'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useToast } from '@/hooks/use-toast'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'

type Reservation = {
  id: string
  userId: string
  user: {
    name: string | null
    email: string
  }
  storageUnitId: string
  storageUnit: {
    name: string
    size: string
    type: string
  }
  startDate: string
  endDate: string
  months: number
  status: string
  monthlyPrice: number
  totalPrice: number
  discountRate: number
  isPaid: boolean
  paymentMethod: string | null
  paymentDate: string | null
  purpose: string | null
  notes: string | null
  createdAt: string
  updatedAt: string
}

type SettlementData = {
  year: number
  month: number
  statistics: {
    totalReservations: number
    totalRevenue: number
    paidRevenue: number
    unpaidRevenue: number
    cashRevenue: number
    cardRevenue: number
    statusStats: {
      PENDING: number
      CONFIRMED: number
      APPROVED: number
      REJECTED: number
      CANCELLED: number
      COMPLETED: number
    }
  }
  reservations: Reservation[]
}

export default function SettlementsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [settlementData, setSettlementData] = useState<SettlementData | null>(null)

  // 현재 날짜 기준으로 초기 년월 설정
  const now = new Date()
  const [selectedYear, setSelectedYear] = useState(now.getFullYear())
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1)

  const loadSettlementData = async (year: number, month: number) => {
    setLoading(true)
    try {
      const response = await fetch(
        `/api/admin/settlements?year=${year}&month=${month}`
      )
      if (response.ok) {
        const data = await response.json()
        setSettlementData(data)
      } else {
        const error = await response.json()
        throw new Error(error.error || '정산 데이터 로딩 실패')
      }
    } catch (error) {
      console.error('정산 데이터 로딩 실패:', error)
      const message = error instanceof Error ? error.message : '정산 데이터를 불러오는데 실패했습니다'
      toast({
        title: '오류',
        description: message,
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSettlementData(selectedYear, selectedMonth)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handlePrevMonth = () => {
    let newMonth = selectedMonth - 1
    let newYear = selectedYear

    if (newMonth < 1) {
      newMonth = 12
      newYear = selectedYear - 1
    }

    setSelectedMonth(newMonth)
    setSelectedYear(newYear)
    loadSettlementData(newYear, newMonth)
  }

  const handleNextMonth = () => {
    let newMonth = selectedMonth + 1
    let newYear = selectedYear

    if (newMonth > 12) {
      newMonth = 1
      newYear = selectedYear + 1
    }

    setSelectedMonth(newMonth)
    setSelectedYear(newYear)
    loadSettlementData(newYear, newMonth)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <Badge className="bg-green-500">승인됨</Badge>
      case 'CONFIRMED':
        return <Badge className="bg-blue-500">결제완료</Badge>
      case 'PENDING':
        return <Badge variant="secondary">대기중</Badge>
      case 'REJECTED':
        return <Badge variant="destructive">거절됨</Badge>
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
          <h1 className="text-3xl font-bold">매출 정산</h1>
          <p className="text-muted-foreground">
            월별 예약 및 매출 현황을 확인하세요
          </p>
        </div>
      </div>

      {/* Date Selector */}
      <Card>
        <CardHeader>
          <CardTitle>조회 기간</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevMonth}
              disabled={loading}
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </Button>

            <div className="min-w-[200px] text-center">
              <h3 className="text-2xl font-bold">
                {selectedYear}년 {selectedMonth}월
              </h3>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={handleNextMonth}
              disabled={loading}
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      {settlementData && (
        <>
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">총 예약 건수</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {settlementData.statistics.totalReservations}건
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">총 매출</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {settlementData.statistics.totalRevenue.toLocaleString()}원
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">결제완료</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {settlementData.statistics.paidRevenue.toLocaleString()}원
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">미결제</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {settlementData.statistics.unpaidRevenue.toLocaleString()}원
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment Method Stats */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">💵 현금 결제</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {settlementData.statistics.cashRevenue.toLocaleString()}원
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">💳 카드 결제</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {settlementData.statistics.cardRevenue.toLocaleString()}원
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Status Stats */}
          <Card>
            <CardHeader>
              <CardTitle>상태별 통계</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">대기중</p>
                  <p className="text-xl font-bold">{settlementData.statistics.statusStats.PENDING}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">결제완료</p>
                  <p className="text-xl font-bold">{settlementData.statistics.statusStats.CONFIRMED}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">승인됨</p>
                  <p className="text-xl font-bold">{settlementData.statistics.statusStats.APPROVED}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">거절됨</p>
                  <p className="text-xl font-bold">{settlementData.statistics.statusStats.REJECTED}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">취소됨</p>
                  <p className="text-xl font-bold">{settlementData.statistics.statusStats.CANCELLED}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">완료됨</p>
                  <p className="text-xl font-bold">{settlementData.statistics.statusStats.COMPLETED}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reservations Table */}
          <Card>
            <CardHeader>
              <CardTitle>예약 상세 내역</CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  로딩 중...
                </p>
              ) : settlementData.reservations.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  해당 기간의 예약 내역이 없습니다
                </p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>예약일</TableHead>
                      <TableHead>고객명</TableHead>
                      <TableHead>창고</TableHead>
                      <TableHead>기간</TableHead>
                      <TableHead>금액</TableHead>
                      <TableHead>결제</TableHead>
                      <TableHead>상태</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {settlementData.reservations.map((reservation) => (
                      <TableRow key={reservation.id}>
                        <TableCell>
                          {format(new Date(reservation.createdAt), 'MM/dd HH:mm', { locale: ko })}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">
                              {reservation.user.name || reservation.user.email}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {reservation.user.email}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{reservation.storageUnit.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {reservation.storageUnit.size}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <p>{format(new Date(reservation.startDate), 'MM/dd', { locale: ko })}</p>
                            <p className="text-muted-foreground">
                              {reservation.months}개월
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{reservation.totalPrice.toLocaleString()}원</TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            {reservation.isPaid ? (
                              <Badge className="bg-green-500">결제완료</Badge>
                            ) : (
                              <Badge variant="secondary">미결제</Badge>
                            )}
                            {reservation.paymentMethod && (
                              <span className="text-xs text-muted-foreground">
                                {reservation.paymentMethod === '카드' ? '💳 카드' : '💵 현금'}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(reservation.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
