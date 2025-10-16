import Link from 'next/link'
import { notFound } from 'next/navigation'

// 임시 데이터
const storageUnitsData = {
  '1': {
    id: '1',
    name: '소형 창고 (1평)',
    size: '1평',
    type: 'INDOOR',
    pricePerMonth: 150000,
    features: ['항온항습', '24시간 출입', 'CCTV', '개인 잠금장치'],
    description: '소량의 물품 보관에 적합한 공간입니다.',
    dimensions: '가로 1.8m × 세로 1.8m × 높이 2.4m',
    suitable: ['의류 보관', '소형 가전', '책/서류', '계절 용품'],
  },
  '2': {
    id: '2',
    name: '중형 창고 (2평)',
    size: '2평',
    type: 'INDOOR',
    pricePerMonth: 280000,
    features: ['항온항습', '24시간 출입', 'CCTV', '개인 잠금장치'],
    description: '이사 짐이나 가구 보관에 적합한 공간입니다.',
    dimensions: '가로 2.4m × 세로 2.7m × 높이 2.4m',
    suitable: ['가구', '가전제품', '이사 짐', '사무용품'],
  },
  '3': {
    id: '3',
    name: '대형 창고 (3평)',
    size: '3평',
    type: 'INDOOR',
    pricePerMonth: 400000,
    features: ['항온항습', '24시간 출입', 'CCTV', '개인 잠금장치'],
    description: '대량의 물품이나 사무실 집기 보관에 적합합니다.',
    dimensions: '가로 3.0m × 세로 3.3m × 높이 2.4m',
    suitable: ['대형 가구', '사무실 집기', '재고 상품', '악기'],
  },
  '4': {
    id: '4',
    name: '실외 창고 (5평)',
    size: '5평',
    type: 'OUTDOOR',
    pricePerMonth: 500000,
    features: ['차량 접근', '24시간 출입', 'CCTV', '넓은 공간'],
    description: '대형 물품이나 건설 자재 보관에 적합합니다.',
    dimensions: '가로 4.5m × 세로 3.7m × 높이 2.7m',
    suitable: ['건설 자재', '대형 기계', '차량 부품', '인테리어 자재'],
  },
}

export default function StorageUnitDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const unit = storageUnitsData[params.id as keyof typeof storageUnitsData]

  if (!unit) {
    notFound()
  }

  const calculateDiscountedPrice = (months: number) => {
    let discount = 0
    if (months >= 12) discount = 0.15
    else if (months >= 6) discount = 0.10
    else if (months >= 3) discount = 0.05

    return Math.round(unit.pricePerMonth * (1 - discount))
  }

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <Link href="/" className="text-gray-500 hover:text-gray-700">
            홈
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <Link
            href="/storage-units"
            className="text-gray-500 hover:text-gray-700"
          >
            지점/요금
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900 font-semibold">{unit.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Image & Gallery */}
          <div>
            <div
              className={`w-full h-96 rounded-xl ${
                unit.type === 'INDOOR' ? 'bg-blue-400' : 'bg-green-400'
              } flex items-center justify-center mb-4`}
            >
              <span className="text-white text-3xl font-bold">
                {unit.type === 'INDOOR' ? '실내형' : '실외형'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`h-24 rounded-lg ${
                    unit.type === 'INDOOR' ? 'bg-blue-200' : 'bg-green-200'
                  } flex items-center justify-center`}
                >
                  <span className="text-gray-600 text-sm">사진 {i}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Details */}
          <div>
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4 ${
                unit.type === 'INDOOR'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-green-100 text-green-800'
              }`}
            >
              {unit.size} · {unit.type === 'INDOOR' ? '실내형' : '실외형'}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {unit.name}
            </h1>
            <p className="text-xl text-gray-600 mb-6">{unit.description}</p>

            {/* Price */}
            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-gray-600 mb-1">월 임대료 (기본)</p>
                  <p className="text-4xl font-bold text-blue-600">
                    {unit.pricePerMonth.toLocaleString()}원
                  </p>
                </div>
              </div>
              
              <div className="border-t pt-4 mt-4">
                <p className="font-semibold mb-2">할인 적용 시</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">3개월 계약 (5% 할인)</span>
                    <span className="font-semibold">
                      {calculateDiscountedPrice(3).toLocaleString()}원/월
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">6개월 계약 (10% 할인)</span>
                    <span className="font-semibold">
                      {calculateDiscountedPrice(6).toLocaleString()}원/월
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">12개월 계약 (15% 할인)</span>
                    <span className="font-semibold text-blue-600">
                      {calculateDiscountedPrice(12).toLocaleString()}원/월
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 mb-8">
              <Link
                href={`/reservation?unit=${unit.id}`}
                className="flex-1 text-center px-6 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-lg"
              >
                바로 예약하기
              </Link>
              <a
                href="tel:1588-0000"
                className="px-6 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                📞 문의
              </a>
            </div>

            {/* Specs */}
            <div className="border-t pt-6">
              <h3 className="font-bold text-lg mb-4">상세 정보</h3>
              <dl className="space-y-3">
                <div className="flex">
                  <dt className="w-32 text-gray-600">크기</dt>
                  <dd className="flex-1 font-semibold">{unit.size}</dd>
                </div>
                <div className="flex">
                  <dt className="w-32 text-gray-600">실제 치수</dt>
                  <dd className="flex-1 font-semibold">{unit.dimensions}</dd>
                </div>
                <div className="flex">
                  <dt className="w-32 text-gray-600">유형</dt>
                  <dd className="flex-1 font-semibold">
                    {unit.type === 'INDOOR' ? '실내형' : '실외형'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">제공 서비스</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {unit.features.map((feature, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-lg p-6 text-center"
              >
                <p className="font-semibold">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Suitable For Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">이런 물품 보관에 적합해요</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {unit.suitable.map((item, index) => (
              <div
                key={index}
                className="bg-blue-50 rounded-lg p-6 text-center"
              >
                <p className="font-semibold text-blue-900">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gray-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6">안내 사항</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <svg
                className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              최소 계약 기간은 1개월이며, 장기 계약 시 할인 혜택이 적용됩니다.
            </li>
            <li className="flex items-start">
              <svg
                className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              계약 후 24시간 언제든지 자유롭게 출입 가능합니다.
            </li>
            <li className="flex items-start">
              <svg
                className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              위험물, 불법 물품, 부패 가능 식품 등은 보관이 불가합니다.
            </li>
            <li className="flex items-start">
              <svg
                className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              보관 물품에 대한 별도 보험 가입을 권장합니다.
            </li>
          </ul>
        </div>

        {/* Other Units */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">다른 창고도 확인해보세요</h2>
          <Link
            href="/storage-units"
            className="inline-block text-blue-600 font-semibold hover:underline"
          >
            전체 창고 보기 →
          </Link>
        </div>
      </div>
    </div>
  )
}
