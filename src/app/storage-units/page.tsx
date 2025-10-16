import Link from 'next/link'

// 임시 데이터 (나중에 데이터베이스에서 가져옴)
const storageUnits = [
  {
    id: '1',
    name: '소형 창고 (1평)',
    size: '1평',
    type: 'INDOOR',
    pricePerMonth: 150000,
    features: ['항온항습', '24시간 출입', 'CCTV', '개인 잠금장치'],
    description: '소량의 물품 보관에 적합한 공간입니다.',
  },
  {
    id: '2',
    name: '중형 창고 (2평)',
    size: '2평',
    type: 'INDOOR',
    pricePerMonth: 280000,
    features: ['항온항습', '24시간 출입', 'CCTV', '개인 잠금장치'],
    description: '이사 짐이나 가구 보관에 적합한 공간입니다.',
  },
  {
    id: '3',
    name: '대형 창고 (3평)',
    size: '3평',
    type: 'INDOOR',
    pricePerMonth: 400000,
    features: ['항온항습', '24시간 출입', 'CCTV', '개인 잠금장치'],
    description: '대량의 물품이나 사무실 집기 보관에 적합합니다.',
  },
  {
    id: '4',
    name: '실외 창고 (5평)',
    size: '5평',
    type: 'OUTDOOR',
    pricePerMonth: 500000,
    features: ['차량 접근', '24시간 출입', 'CCTV', '넓은 공간'],
    description: '대형 물품이나 건설 자재 보관에 적합합니다.',
  },
]

export default function StorageUnitsPage() {
  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            지점 및 요금 안내
          </h1>
          <p className="text-xl text-gray-600">
            다양한 크기의 창고를 합리적인 가격에 제공합니다
          </p>
        </div>

        {/* Pricing Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            💰 할인 혜택 안내
          </h3>
          <ul className="text-blue-800 space-y-1">
            <li>• 3개월 이상 계약: 5% 할인</li>
            <li>• 6개월 이상 계약: 10% 할인</li>
            <li>• 12개월 이상 계약: 15% 할인</li>
          </ul>
        </div>

        {/* Storage Units Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {storageUnits.map((unit) => (
            <div
              key={unit.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              {/* Image Placeholder */}
              <div className={`h-48 ${unit.type === 'INDOOR' ? 'bg-blue-400' : 'bg-green-400'} flex items-center justify-center`}>
                <span className="text-white text-2xl font-bold">
                  {unit.type === 'INDOOR' ? '실내형' : '실외형'}
                </span>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      {unit.name}
                    </h3>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      unit.type === 'INDOOR' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {unit.size}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-blue-600">
                      {unit.pricePerMonth.toLocaleString()}원
                    </p>
                    <p className="text-sm text-gray-600">/ 월</p>
                  </div>
                </div>

                <p className="text-gray-600 mb-4">{unit.description}</p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">제공 서비스</h4>
                  <div className="flex flex-wrap gap-2">
                    {unit.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Link
                    href={`/storage-units/${unit.id}`}
                    className="flex-1 text-center px-4 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
                  >
                    자세히 보기
                  </Link>
                  <Link
                    href={`/reservation?unit=${unit.id}`}
                    className="flex-1 text-center px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    예약하기
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            문의 및 상담
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold mb-1">전화 문의</h3>
                <p className="text-gray-600">1588-0000</p>
                <p className="text-sm text-gray-500">평일 09:00-18:00</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold mb-1">이메일 문의</h3>
                <p className="text-gray-600">info@warehouse.com</p>
                <p className="text-sm text-gray-500">24시간 접수</p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold mb-1">위치</h3>
                <p className="text-gray-600">서울특별시 강남구</p>
                <p className="text-sm text-gray-500">지하철 2호선 강남역</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
