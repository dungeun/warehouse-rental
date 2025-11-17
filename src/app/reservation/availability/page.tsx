'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from 'date-fns'
import { ko } from 'date-fns/locale'
import Link from 'next/link'

type StorageUnit = {
  id: string
  name: string
  size: string
  type: string
  isAvailable: boolean
  monthlyPrice: number
  description: string | null
}

type Reservation = {
  id: string
  userId: string
  user: {
    name: string | null
    email: string
  }
  startDate: string
  endDate: string
  status: string
}

type AvailabilityData = {
  year: number
  month: number
  storageUnits: StorageUnit[]
  availabilityByUnit: Record<string, Record<string, Reservation[]>>
  totalReservations: number
}

export default function AvailabilityPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [availabilityData, setAvailabilityData] = useState<AvailabilityData | null>(null)

  // 현재 날짜 기준으로 초기 년월 설정
  const now = new Date()
  const [selectedYear, setSelectedYear] = useState(now.getFullYear())
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1)

  const loadAvailabilityData = async (year: number, month: number) => {
    setLoading(true)
    try {
      const response = await fetch(
        `/api/storage-units/availability?year=${year}&month=${month}`
      )
      if (response.ok) {
        const data = await response.json()
        setAvailabilityData(data)
      } else {
        const error = await response.json()
        throw new Error(error.error || '예약 현황 로딩 실패')
      }
    } catch (error) {
      console.error('예약 현황 로딩 실패:', error)
      const message = error instanceof Error ? error.message : '예약 현황을 불러오는데 실패했습니다'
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
    loadAvailabilityData(selectedYear, selectedMonth)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedYear, selectedMonth])

  const handlePrevMonth = () => {
    let newMonth = selectedMonth - 1
    let newYear = selectedYear

    if (newMonth < 1) {
      newMonth = 12
      newYear = selectedYear - 1
    }

    setSelectedMonth(newMonth)
    setSelectedYear(newYear)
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
  }

  const renderMiniCalendar = (unit: StorageUnit) => {
    if (!availabilityData) return null

    const monthStart = startOfMonth(new Date(selectedYear, selectedMonth - 1))
    const monthEnd = endOfMonth(monthStart)
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd })
    const startDayOfWeek = getDay(monthStart)

    const weekDays = ['일', '월', '화', '수', '목', '금', '토']
    const emptyDays = Array(startDayOfWeek).fill(null)

    const unitAvailability = availabilityData.availabilityByUnit[unit.id] || {}

    return (
      <div className="mt-4">
        {/* Week day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day, index) => (
            <div
              key={day}
              className={`text-center text-xs font-medium ${
                index === 0 ? 'text-red-600' : index === 6 ? 'text-blue-600' : ''
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells */}
          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square" />
          ))}

          {/* Days */}
          {daysInMonth.map((day) => {
            const dateKey = format(day, 'yyyy-MM-dd')
            const isReserved = !!unitAvailability[dateKey]
            const dayOfWeek = getDay(day)
            const isPast = day < new Date(new Date().setHours(0, 0, 0, 0))

            return (
              <div
                key={dateKey}
                className={`aspect-square flex items-center justify-center text-xs rounded ${
                  isPast
                    ? 'bg-gray-100 text-gray-400'
                    : isReserved
                    ? 'bg-red-100 text-red-700 font-semibold'
                    : 'bg-green-100 text-green-700 font-semibold'
                } ${
                  dayOfWeek === 0
                    ? 'text-red-600'
                    : dayOfWeek === 6
                    ? 'text-blue-600'
                    : ''
                }`}
              >
                {format(day, 'd')}
              </div>
            )
          })}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-100 rounded"></div>
            <span className="text-muted-foreground">예약 가능</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-100 rounded"></div>
            <span className="text-muted-foreground">예약됨</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">창고 예약 현황</h1>
        <p className="text-muted-foreground">
          각 창고의 월별 예약 가능 현황을 확인하세요
        </p>
      </div>

      {/* Date Selector */}
      <Card className="mb-6">
        <CardContent className="pt-6">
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

      {/* Loading State */}
      {loading && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">로딩 중...</p>
        </div>
      )}

      {/* Storage Units Grid */}
      {!loading && availabilityData && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availabilityData.storageUnits.map((unit) => {
            const unitReservations = Object.values(
              availabilityData.availabilityByUnit[unit.id] || {}
            ).flat()
            const isAvailableThisMonth = unitReservations.length === 0

            return (
              <Card key={unit.id} className="overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{unit.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {unit.size} · {unit.type}
                      </p>
                    </div>
                    <Badge
                      variant={isAvailableThisMonth ? 'default' : 'secondary'}
                      className={
                        isAvailableThisMonth ? 'bg-green-500' : 'bg-red-500'
                      }
                    >
                      {isAvailableThisMonth ? '이달 예약 가능' : '예약됨'}
                    </Badge>
                  </div>
                  <p className="text-xl font-bold mt-2">
                    {unit.monthlyPrice.toLocaleString()}원/월
                  </p>
                </CardHeader>

                <CardContent>
                  {renderMiniCalendar(unit)}

                  <Link href={`/storage-units/${unit.id}`}>
                    <Button className="w-full mt-4" variant="outline">
                      상세 정보 및 예약하기
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      {/* Empty State */}
      {!loading && availabilityData && availabilityData.storageUnits.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">등록된 창고가 없습니다</p>
        </div>
      )}
    </div>
  )
}
