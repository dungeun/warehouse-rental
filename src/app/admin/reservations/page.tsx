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
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from 'date-fns'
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
    id?: string
    name: string
    size?: string
    type?: string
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

type CalendarData = {
  year: number
  month: number
  reservationsByDate: Record<string, Reservation[]>
  storageUnitStatus: Array<{
    id: string
    name: string
    size: string
    type: string
    isAvailable: boolean
    isReserved: boolean
    reservationCount: number
    reservations: Reservation[]
  }>
  totalReservations: number
}

export default function ReservationsManagement() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState<'list' | 'calendar'>('list')
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  // Calendar state
  const now = new Date()
  const [calendarYear, setCalendarYear] = useState(now.getFullYear())
  const [calendarMonth, setCalendarMonth] = useState(now.getMonth() + 1)
  const [calendarData, setCalendarData] = useState<CalendarData | null>(null)
  const [calendarLoading, setCalendarLoading] = useState(false)

  const loadReservations = async () => {
    try {
      const response = await fetch('/api/admin/reservations')
      if (response.ok) {
        const data = await response.json()
        setReservations(data)
      }
    } catch (error) {
      console.error('예약 목록 로딩 실패:', error)
      toast({
        title: '오류',
        description: '예약 목록을 불러오는데 실패했습니다',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const loadCalendarData = async (year: number, month: number) => {
    setCalendarLoading(true)
    try {
      const response = await fetch(
        `/api/admin/reservations/calendar?year=${year}&month=${month}`
      )
      if (response.ok) {
        const data = await response.json()
        setCalendarData(data)
      } else {
        const error = await response.json()
        throw new Error(error.error || '달력 데이터 로딩 실패')
      }
    } catch (error) {
      console.error('달력 데이터 로딩 실패:', error)
      const message = error instanceof Error ? error.message : '달력 데이터를 불러오는데 실패했습니다'
      toast({
        title: '오류',
        description: message,
        variant: 'destructive',
      })
    } finally {
      setCalendarLoading(false)
    }
  }

  useEffect(() => {
    loadReservations()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (activeTab === 'calendar') {
      loadCalendarData(calendarYear, calendarMonth)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, calendarYear, calendarMonth])

  const stats = {
    total: reservations.length,
    pending: reservations.filter(r => r.status === 'PENDING').length,
    confirmed: reservations.filter(r => r.status === 'CONFIRMED' || r.status === 'APPROVED').length,
    totalAmount: reservations.reduce((sum, r) => sum + r.totalPrice, 0),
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

  const handleApprove = async (reservationId: string) => {
    if (!confirm('이 예약을 승인하시겠습니까?')) {
      return
    }

    setActionLoading(reservationId)
    try {
      const response = await fetch(`/api/admin/reservations/${reservationId}/approve`, {
        method: 'POST',
      })

      if (response.ok) {
        toast({
          title: '성공',
          description: '예약이 승인되었습니다',
        })
        loadReservations()
        if (activeTab === 'calendar') {
          loadCalendarData(calendarYear, calendarMonth)
        }
      } else {
        const error = await response.json()
        throw new Error(error.error || '승인에 실패했습니다')
      }
    } catch (error) {
      console.error('예약 승인 실패:', error)
      const message = error instanceof Error ? error.message : '예약 승인에 실패했습니다'
      toast({
        title: '오류',
        description: message,
        variant: 'destructive',
      })
    } finally {
      setActionLoading(null)
    }
  }

  const handleReject = async (reservationId: string) => {
    if (!confirm('이 예약을 취소하시겠습니까?')) {
      return
    }

    setActionLoading(reservationId)
    try {
      const response = await fetch(`/api/admin/reservations/${reservationId}/approve`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast({
          title: '성공',
          description: '예약이 취소되었습니다',
        })
        loadReservations()
        if (activeTab === 'calendar') {
          loadCalendarData(calendarYear, calendarMonth)
        }
      } else {
        const error = await response.json()
        throw new Error(error.error || '취소에 실패했습니다')
      }
    } catch (error) {
      console.error('예약 취소 실패:', error)
      const message = error instanceof Error ? error.message : '예약 취소에 실패했습니다'
      toast({
        title: '오류',
        description: message,
        variant: 'destructive',
      })
    } finally {
      setActionLoading(null)
    }
  }

  const handlePrevMonth = () => {
    let newMonth = calendarMonth - 1
    let newYear = calendarYear

    if (newMonth < 1) {
      newMonth = 12
      newYear = calendarYear - 1
    }

    setCalendarMonth(newMonth)
    setCalendarYear(newYear)
  }

  const handleNextMonth = () => {
    let newMonth = calendarMonth + 1
    let newYear = calendarYear

    if (newMonth > 12) {
      newMonth = 1
      newYear = calendarYear + 1
    }

    setCalendarMonth(newMonth)
    setCalendarYear(newYear)
  }

  // Calendar rendering helper
  const renderCalendar = () => {
    if (calendarLoading || !calendarData) {
      return (
        <p className="text-sm text-muted-foreground text-center py-8">
          로딩 중...
        </p>
      )
    }

    const monthStart = startOfMonth(new Date(calendarYear, calendarMonth - 1))
    const monthEnd = endOfMonth(monthStart)
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })
    const startDayOfWeek = getDay(monthStart)

    const weekDays = ['일', '월', '화', '수', '목', '금', '토']
    const emptyDays = Array(startDayOfWeek).fill(null)

    return (
      <div className="space-y-4">
        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Week day headers */}
          {weekDays.map((day, index) => (
            <div
              key={day}
              className={`text-center font-medium py-2 ${
                index === 0 ? 'text-red-600' : index === 6 ? 'text-blue-600' : ''
              }`}
            >
              {day}
            </div>
          ))}

          {/* Empty cells for days before month starts */}
          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square" />
          ))}

          {/* Days of the month */}
          {daysInMonth.map((day) => {
            const dateKey = format(day, 'yyyy-MM-dd')
            const dayReservations = calendarData.reservationsByDate[dateKey] || []
            const hasReservations = dayReservations.length > 0
            const dayOfWeek = getDay(day)

            return (
              <div
                key={dateKey}
                className={`aspect-square border rounded-lg p-2 ${
                  hasReservations ? 'bg-blue-50 border-blue-300' : 'bg-white'
                } ${dayOfWeek === 0 ? 'border-red-200' : dayOfWeek === 6 ? 'border-blue-200' : ''}`}
              >
                <div
                  className={`text-sm font-medium mb-1 ${
                    dayOfWeek === 0 ? 'text-red-600' : dayOfWeek === 6 ? 'text-blue-600' : ''
                  }`}
                >
                  {format(day, 'd')}
                </div>
                {hasReservations && (
                  <div className="text-xs">
                    <div className="bg-blue-500 text-white rounded px-1 py-0.5 text-center">
                      {dayReservations.length}건
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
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

      {/* Tabs */}
      <div className="flex gap-2 border-b">
        <button
          onClick={() => setActiveTab('list')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === 'list'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          목록 보기
        </button>
        <button
          onClick={() => setActiveTab('calendar')}
          className={`px-4 py-2 font-medium border-b-2 transition-colors ${
            activeTab === 'calendar'
              ? 'border-primary text-primary'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          달력 보기
        </button>
      </div>

      {/* List View */}
      {activeTab === 'list' && (
        <Card>
          <CardHeader>
            <CardTitle>예약 목록</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                로딩 중...
              </p>
            ) : reservations.length === 0 ? (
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
                    <TableHead>액션</TableHead>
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
                        <div className="flex flex-col gap-1">
                          {reservation.isPaid ? (
                            <>
                              <Badge className="bg-green-500">결제완료</Badge>
                              {reservation.paymentMethod && (
                                <span className="text-xs text-muted-foreground">
                                  {reservation.paymentMethod === '카드' ? '💳 카드' : '💵 현금'}
                                </span>
                              )}
                            </>
                          ) : (
                            <>
                              <Badge variant="secondary">미결제</Badge>
                              {reservation.paymentMethod ? (
                                <span className="text-xs text-muted-foreground">
                                  {reservation.paymentMethod === '카드' ? '💳 카드' : '💵 현금'}
                                </span>
                              ) : (
                                <span className="text-xs text-muted-foreground">💵 현금</span>
                              )}
                            </>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(reservation.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {(reservation.status === 'PENDING' || reservation.status === 'CONFIRMED') && (
                            <Button
                              size="sm"
                              onClick={() => handleApprove(reservation.id)}
                              disabled={actionLoading === reservation.id}
                            >
                              승인
                            </Button>
                          )}
                          {(reservation.status === 'PENDING' || reservation.status === 'CONFIRMED') && (
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleReject(reservation.id)}
                              disabled={actionLoading === reservation.id}
                            >
                              취소
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}

      {/* Calendar View */}
      {activeTab === 'calendar' && (
        <div className="space-y-4">
          {/* Date Navigator */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePrevMonth}
                  disabled={calendarLoading}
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
                    {calendarYear}년 {calendarMonth}월
                  </h3>
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleNextMonth}
                  disabled={calendarLoading}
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

          {/* Calendar */}
          <Card>
            <CardHeader>
              <CardTitle>예약 달력</CardTitle>
            </CardHeader>
            <CardContent>
              {renderCalendar()}
            </CardContent>
          </Card>

          {/* Storage Unit Status */}
          {calendarData && (
            <Card>
              <CardHeader>
                <CardTitle>창고 예약 현황</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {calendarData.storageUnitStatus.map((unit) => (
                    <div
                      key={unit.id}
                      className={`p-4 border rounded-lg ${
                        unit.isReserved ? 'bg-red-50 border-red-300' : 'bg-green-50 border-green-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold">{unit.name}</h4>
                        <Badge variant={unit.isReserved ? 'destructive' : 'default'}>
                          {unit.isReserved ? '예약됨' : '예약 가능'}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {unit.size} · {unit.type}
                      </p>
                      {unit.isReserved && (
                        <div className="text-sm">
                          <p className="font-medium">이달 예약: {unit.reservationCount}건</p>
                          {unit.reservations.slice(0, 2).map((res) => (
                            <div key={res.id} className="mt-1 text-xs text-muted-foreground">
                              {format(new Date(res.startDate), 'MM/dd', { locale: ko })} ~ {format(new Date(res.endDate), 'MM/dd', { locale: ko })}
                            </div>
                          ))}
                          {unit.reservations.length > 2 && (
                            <p className="text-xs text-muted-foreground mt-1">
                              외 {unit.reservations.length - 2}건
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
