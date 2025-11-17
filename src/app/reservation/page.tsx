'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { loadTossPayments } from '@tosspayments/payment-sdk'

type StorageUnit = {
  id: string
  name: string
  size: string
  type: string
  pricePerMonth: number
  isAvailable: boolean
  description?: string
  features: string[]
  imageUrl?: string
}

export default function ReservationPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  const [storageUnits, setStorageUnits] = useState<StorageUnit[]>([])
  const [selectedUnit, setSelectedUnit] = useState('')
  const [months, setMonths] = useState(1)
  const [startDate, setStartDate] = useState('')
  const [purpose, setPurpose] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  // 로그인한 사용자 정보로 자동 입력
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  // 토스 클라이언트 키
  const [tossClientKey, setTossClientKey] = useState('')

  // 로그인 체크
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  // 창고 목록 가져오기
  useEffect(() => {
    const fetchStorageUnits = async () => {
      try {
        const response = await fetch('/api/storage-units')
        if (response.ok) {
          const data = await response.json()
          setStorageUnits(data)
        }
      } catch (error) {
        console.error('창고 목록 로딩 실패:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStorageUnits()
  }, [])

  // 로그인한 사용자 정보 자동 입력
  useEffect(() => {
    const fetchUserInfo = async () => {
      if (session?.user) {
        try {
          const response = await fetch('/api/user/me')
          if (response.ok) {
            const userData = await response.json()
            setName(userData.name || '')
            setEmail(userData.email || '')
            setPhone(userData.phone || '')
          }
        } catch (error) {
          console.error('사용자 정보 로딩 실패:', error)
          // 세션 정보라도 사용
          setName(session.user.name || '')
          setEmail(session.user.email || '')
        }
      }
    }

    fetchUserInfo()
  }, [session])

  // 토스 클라이언트 키 가져오기
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/settings/public')
        if (response.ok) {
          const settings = await response.json()
          if (settings.tossClientKey) {
            setTossClientKey(settings.tossClientKey)
          }
        }
      } catch (error) {
        console.error('설정 로딩 실패:', error)
      }
    }

    fetchSettings()
  }, [])

  const calculatePrice = () => {
    if (!selectedUnit) return 0
    const unit = storageUnits.find((u) => u.id === selectedUnit)
    if (!unit) return 0

    let discount = 0
    if (months >= 12) discount = 0.15
    else if (months >= 6) discount = 0.10
    else if (months >= 3) discount = 0.05

    const monthlyPrice = Math.round(unit.pricePerMonth * (1 - discount))
    return monthlyPrice * months
  }

  const getDiscountLabel = () => {
    if (months >= 12) return '15% 할인 적용'
    if (months >= 6) return '10% 할인 적용'
    if (months >= 3) return '5% 할인 적용'
    return '할인 없음'
  }

  // 현금결제 (예약만 생성, 관리자 승인 대기)
  const handleCashPayment = async () => {
    setShowPaymentModal(false)
    setSubmitting(true)

    try {
      // 예약 생성 (결제 없음)
      const reservationResponse = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          storageUnitId: selectedUnit,
          startDate,
          months,
          purpose: purpose || undefined,
          paymentMethod: '현금',
        }),
      })

      if (!reservationResponse.ok) {
        const error = await reservationResponse.json()
        throw new Error(error.error || '예약 생성에 실패했습니다')
      }

      alert('현금결제 예약이 접수되었습니다! 관리자 승인 후 이용 가능합니다.')
      router.push('/')
    } catch (error) {
      console.error('현금결제 예약 실패:', error)
      const message = error instanceof Error ? error.message : '예약 생성 중 오류가 발생했습니다'
      alert(message)
      setSubmitting(false)
    }
  }

  // 온라인결제 (토스페이먼츠)
  const handleOnlinePayment = async () => {
    setShowPaymentModal(false)
    setSubmitting(true)

    try {
      // 1. 예약 생성
      const reservationResponse = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          storageUnitId: selectedUnit,
          startDate,
          months,
          purpose: purpose || undefined,
          paymentMethod: '카드',
        }),
      })

      if (!reservationResponse.ok) {
        const error = await reservationResponse.json()
        throw new Error(error.error || '예약 생성에 실패했습니다')
      }

      const { reservation } = await reservationResponse.json()
      const totalPrice = calculatePrice()

      // 2. 토스 결제창 로드 및 실행
      const tossPayments = await loadTossPayments(tossClientKey)

      // 전화번호에서 숫자만 추출 (토스는 하이픈 등 특수문자 불허)
      const phoneNumberOnly = phone.replace(/[^0-9]/g, '')

      await tossPayments.requestPayment('카드', {
        amount: totalPrice,
        orderId: reservation.id,
        orderName: `${reservation.storageUnit.name} ${months}개월 임대`,
        successUrl: `${window.location.origin}/reservation/success`,
        failUrl: `${window.location.origin}/reservation`,
        customerEmail: email,
        customerName: name,
        customerMobilePhone: phoneNumberOnly,
      })
    } catch (error) {
      console.error('온라인결제 실패:', error)
      const message = error instanceof Error ? error.message : '결제 처리 중 오류가 발생했습니다'
      alert(message)
      setSubmitting(false)
    }
  }

  // 예약하기 버튼 클릭 (결제 방식 선택 모달 표시)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedUnit || !startDate) {
      alert('필수 정보를 모두 입력해주세요')
      return
    }

    if (!phone) {
      alert('연락처를 입력해주세요')
      return
    }

    // 결제 방식 선택 모달 표시
    setShowPaymentModal(true)
  }

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            창고 예약하기
          </h1>
          <p className="text-xl text-gray-600">
            원하는 창고와 기간을 선택하세요
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Storage Unit Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                창고 선택 *
              </label>
              {loading ? (
                <div className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500">
                  창고 목록을 불러오는 중...
                </div>
              ) : (
                <select
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">창고를 선택하세요</option>
                  {storageUnits.map((unit) => (
                    <option key={unit.id} value={unit.id}>
                      {unit.name} ({unit.size}, {unit.type === 'INDOOR' ? '실내' : '실외'}) - {unit.pricePerMonth.toLocaleString()}원/월
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Contract Period */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                계약 기간 (개월) *
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="24"
                  value={months}
                  onChange={(e) => setMonths(parseInt(e.target.value))}
                  className="flex-1"
                />
                <div className="w-20 text-center">
                  <span className="text-2xl font-bold text-blue-600">
                    {months}
                  </span>
                  <span className="text-gray-600"> 개월</span>
                </div>
              </div>
              <p className="mt-2 text-sm text-blue-600 font-semibold">
                {getDiscountLabel()}
              </p>
            </div>

            {/* Start Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                시작일 *
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Customer Info */}
            <div className="border-t pt-6 mt-6">
              <h3 className="text-lg font-bold mb-4">예약자 정보</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    이름 *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                    placeholder="홍길동"
                    required
                    readOnly={!!session?.user?.name}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    연락처 *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="010-1234-5678"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    이메일 *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
                    placeholder="example@email.com"
                    required
                    readOnly={!!session?.user?.email}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    사용 목적 (선택)
                  </label>
                  <textarea
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    placeholder="보관 물품 및 사용 목적을 간단히 적어주세요"
                  />
                </div>
              </div>
            </div>

            {/* Price Summary */}
            {selectedUnit && (
              <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                <h3 className="text-lg font-bold mb-4 text-blue-900">
                  예상 비용
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-700">
                    <span>계약 기간</span>
                    <span className="font-semibold">{months}개월</span>
                  </div>
                  {months >= 3 && (
                    <div className="flex justify-between text-blue-600">
                      <span>할인</span>
                      <span className="font-semibold">{getDiscountLabel()}</span>
                    </div>
                  )}
                  <div className="border-t border-blue-300 pt-2 mt-2">
                    <div className="flex justify-between items-end">
                      <span className="text-lg font-semibold text-blue-900">
                        총 금액
                      </span>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-blue-600">
                          {calculatePrice().toLocaleString()}원
                        </p>
                        <p className="text-sm text-gray-600">
                          (월 {Math.round(calculatePrice() / months).toLocaleString()}원)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Terms */}
            <div className="border-t pt-6">
              <label className="flex items-start">
                <input
                  type="checkbox"
                  className="mt-1 mr-3 w-5 h-5 text-blue-600"
                  required
                />
                <span className="text-sm text-gray-700">
                  <Link href="/terms" className="text-blue-600 hover:underline">
                    이용약관
                  </Link>
                  {' '}및{' '}
                  <Link href="/privacy" className="text-blue-600 hover:underline">
                    개인정보처리방침
                  </Link>
                  에 동의합니다. *
                </span>
              </label>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-4">
              <Link
                href="/storage-units"
                className="flex-1 text-center px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                취소
              </Link>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {submitting ? '처리 중...' : '예약하기'}
              </button>
            </div>
          </form>

          {/* Info Note */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              <strong>📌 안내사항:</strong> 예약 신청 후 담당자 확인을 거쳐 최종 승인됩니다.
              승인 완료 시 이메일 및 문자로 안내드립니다.
            </p>
          </div>
        </div>

        {/* Payment Method Selection Modal */}
        {showPaymentModal && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowPaymentModal(false)}
          >
            <div
              className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  결제 방식 선택
                </h2>
                <p className="text-gray-600">
                  원하시는 결제 방식을 선택해주세요
                </p>
              </div>

              {/* Price Summary */}
              {selectedUnit && (
                <div className="bg-blue-50 rounded-lg p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">결제 금액</span>
                    <span className="text-2xl font-bold text-blue-600">
                      {calculatePrice().toLocaleString()}원
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 text-right mt-1">
                    ({months}개월 계약)
                  </p>
                </div>
              )}

              {/* Payment Options */}
              <div className="space-y-3 mb-6">
                {/* Cash Payment Button */}
                <button
                  onClick={handleCashPayment}
                  disabled={submitting}
                  className="w-full px-6 py-4 bg-gray-100 hover:bg-gray-200 border-2 border-gray-300 text-gray-900 rounded-lg font-semibold transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-left">
                      <div className="font-bold text-lg">💵 현금결제</div>
                      <div className="text-sm text-gray-600 mt-1">
                        관리자 승인 후 이용 가능
                      </div>
                    </div>
                    <svg
                      className="w-6 h-6 text-gray-600"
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
                  </div>
                </button>

                {/* Online Payment Button */}
                <button
                  onClick={handleOnlinePayment}
                  disabled={submitting || !tossClientKey}
                  className="w-full px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-left">
                      <div className="font-bold text-lg">💳 온라인결제</div>
                      <div className="text-sm text-blue-100 mt-1">
                        카드 즉시결제 (토스페이먼츠)
                      </div>
                    </div>
                    <svg
                      className="w-6 h-6"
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
                  </div>
                </button>
              </div>

              {/* Cancel Button */}
              <button
                onClick={() => setShowPaymentModal(false)}
                disabled={submitting}
                className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                취소
              </button>

              {/* Additional Info */}
              <div className="mt-4 text-center">
                <p className="text-xs text-gray-500">
                  현금결제는 관리자 승인이 필요하며,<br />
                  온라인결제는 즉시 결제 처리됩니다.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
