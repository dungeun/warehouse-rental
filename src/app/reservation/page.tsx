'use client'

import { useState } from 'react'
import Link from 'next/link'

const storageUnits = [
  { id: '1', name: '소형 창고 (1평)', pricePerMonth: 150000 },
  { id: '2', name: '중형 창고 (2평)', pricePerMonth: 280000 },
  { id: '3', name: '대형 창고 (3평)', pricePerMonth: 400000 },
  { id: '4', name: '실외 창고 (5평)', pricePerMonth: 500000 },
]

export default function ReservationPage() {
  const [selectedUnit, setSelectedUnit] = useState('')
  const [months, setMonths] = useState(1)
  const [startDate, setStartDate] = useState('')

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
          <form className="space-y-6">
            {/* Storage Unit Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                창고 선택 *
              </label>
              <select
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">창고를 선택하세요</option>
                {storageUnits.map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.name} - {unit.pricePerMonth.toLocaleString()}원/월
                  </option>
                ))}
              </select>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="홍길동"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    연락처 *
                  </label>
                  <input
                    type="tel"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="example@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    사용 목적 (선택)
                  </label>
                  <textarea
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
                className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-lg"
              >
                예약하기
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
      </div>
    </div>
  )
}
