'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'

type Reservation = {
  id: string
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
  createdAt: string
}

export default function MyReservationsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  useEffect(() => {
    const loadReservations = async () => {
      try {
        const response = await fetch('/api/reservations')
        if (response.ok) {
          const data = await response.json()
          setReservations(data)
        }
      } catch (error) {
        console.error('예약 목록 로딩 실패:', error)
      } finally {
        setLoading(false)
      }
    }

    if (status === 'authenticated') {
      loadReservations()
    }
  }, [status])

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

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center">로딩 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">내 예약 내역</h1>
          <p className="mt-2 text-gray-600">
            나의 창고 예약 현황을 확인하세요
          </p>
        </div>

        {/* Reservations List */}
        {reservations.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500">예약 내역이 없습니다</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {reservations.map((reservation) => (
              <Card key={reservation.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">
                      {reservation.storageUnit.name}
                    </CardTitle>
                    {getStatusBadge(reservation.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">창고 정보</p>
                        <p className="font-medium">
                          {reservation.storageUnit.size} · {reservation.storageUnit.type}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">계약 기간</p>
                        <p className="font-medium">{reservation.months}개월</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">시작일</p>
                        <p className="font-medium">
                          {format(new Date(reservation.startDate), 'yyyy년 MM월 dd일 (EEE)', { locale: ko })}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">종료일</p>
                        <p className="font-medium">
                          {format(new Date(reservation.endDate), 'yyyy년 MM월 dd일 (EEE)', { locale: ko })}
                        </p>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">월 요금</p>
                        <p className="font-medium">
                          {reservation.monthlyPrice.toLocaleString()}원
                          {reservation.discountRate > 0 && (
                            <span className="ml-2 text-sm text-green-600">
                              ({Math.round(reservation.discountRate * 100)}% 할인)
                            </span>
                          )}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">총 금액</p>
                        <p className="text-xl font-bold text-primary">
                          {reservation.totalPrice.toLocaleString()}원
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">결제 상태</p>
                        <div className="flex items-center gap-2">
                          {reservation.isPaid ? (
                            <Badge className="bg-green-500">결제완료</Badge>
                          ) : (
                            <Badge variant="secondary">미결제</Badge>
                          )}
                          {reservation.paymentMethod && (
                            <span className="text-sm text-gray-600">
                              {reservation.paymentMethod === '카드' ? '💳 카드' : '💵 현금'}
                            </span>
                          )}
                        </div>
                        {reservation.paymentDate && (
                          <p className="text-sm text-gray-500 mt-1">
                            결제일: {format(new Date(reservation.paymentDate), 'yyyy-MM-dd', { locale: ko })}
                          </p>
                        )}
                      </div>
                      {reservation.purpose && (
                        <div>
                          <p className="text-sm text-gray-500">용도</p>
                          <p className="text-sm">{reservation.purpose}</p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-gray-500">예약일</p>
                        <p className="text-sm">
                          {format(new Date(reservation.createdAt), 'yyyy-MM-dd HH:mm', { locale: ko })}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
