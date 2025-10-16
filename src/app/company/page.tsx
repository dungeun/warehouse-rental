import Link from 'next/link'
import { PageHero } from '@/components/ui/page-hero'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function CompanyPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="회사 소개"
        title="다락방창고"
        subtitle="안전하고 편리한 보관 공간을 제공하여, 공간 활용의 새로운 기준을 만들어갑니다"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Company Vision */}
        <Card className="mb-20 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0">
          <CardContent className="p-12">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">우리의 비전</h2>
              <p className="text-xl leading-relaxed opacity-90">
                다락방창고는 개인과 기업 고객에게 안전하고 편리한 보관 공간을 제공하여,
                공간 활용의 새로운 기준을 만들어갑니다. 24시간 무인 운영 시스템과
                최첨단 보안 시설로 고객의 소중한 물건을 지키겠습니다.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Company Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            핵심 가치
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">신뢰</h3>
              <p className="text-gray-600">
                고객과의 약속을 지키고 투명한 운영으로 신뢰를 쌓아갑니다
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">혁신</h3>
              <p className="text-gray-600">
                최신 기술을 도입하여 더 나은 서비스를 제공합니다
              </p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">배려</h3>
              <p className="text-gray-600">
                고객의 니즈를 이해하고 최선의 솔루션을 제공합니다
              </p>
            </div>
          </div>
        </div>

        {/* Company Stats */}
        <div className="mb-20 bg-gray-50 rounded-xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            숫자로 보는 다락방창고
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">5+</div>
              <p className="text-gray-600 font-semibold">년 운영 경험</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">1,000+</div>
              <p className="text-gray-600 font-semibold">누적 고객</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">100+</div>
              <p className="text-gray-600 font-semibold">보관 유닛</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">99%</div>
              <p className="text-gray-600 font-semibold">고객 만족도</p>
            </div>
          </div>
        </div>

        {/* Company Info */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            회사 정보
          </h2>
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="flex border-b pb-4">
                <div className="w-32 font-semibold text-gray-700">회사명</div>
                <div className="flex-1">다락방창고 주식회사</div>
              </div>
              <div className="flex border-b pb-4">
                <div className="w-32 font-semibold text-gray-700">대표이사</div>
                <div className="flex-1">홍길동</div>
              </div>
              <div className="flex border-b pb-4">
                <div className="w-32 font-semibold text-gray-700">사업자번호</div>
                <div className="flex-1">000-00-00000</div>
              </div>
              <div className="flex border-b pb-4">
                <div className="w-32 font-semibold text-gray-700">주소</div>
                <div className="flex-1">서울특별시 강남구 테헤란로 123</div>
              </div>
              <div className="flex border-b pb-4">
                <div className="w-32 font-semibold text-gray-700">전화</div>
                <div className="flex-1">1588-0000</div>
              </div>
              <div className="flex border-b pb-4">
                <div className="w-32 font-semibold text-gray-700">이메일</div>
                <div className="flex-1">info@warehouse.com</div>
              </div>
              <div className="flex">
                <div className="w-32 font-semibold text-gray-700">설립일</div>
                <div className="flex-1">2019년 1월 1일</div>
              </div>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            오시는 길
          </h2>
          <div className="bg-gray-200 rounded-xl h-96 flex items-center justify-center">
            <p className="text-gray-600 text-lg">
              지도 영역 (Google Maps 또는 Kakao Map 연동 예정)
            </p>
          </div>
          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold text-xl mb-4 flex items-center">
                <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                대중교통
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• 지하철 2호선 강남역 3번 출구 도보 5분</li>
                <li>• 버스 146, 472, 4412 강남역 하차</li>
                <li>• 공항버스 6705 강남역 하차</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold text-xl mb-4 flex items-center">
                <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
                </svg>
                주차 안내
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• 건물 지하 주차장 이용 가능</li>
                <li>• 방문 고객 2시간 무료</li>
                <li>• 전기차 충전소 완비</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <Card className="bg-primary text-primary-foreground border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              다락방창고와 함께하세요
            </h2>
            <p className="text-xl mb-8 opacity-90">
              안전하고 편리한 보관 공간을 경험해보세요
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/storage-sizes">
                보관 사이즈 보기
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
