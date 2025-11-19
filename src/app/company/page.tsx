import Link from 'next/link'
import { PageHero } from '@/components/ui/page-hero'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function CompanyPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="회사 소개"
        title="회사소개"
        subtitle="안전하고 편리한 보관 공간을 제공하여, 공간 활용의 새로운 기준을 만들어갑니다"
      />

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">

        {/* Company Vision */}
        <div className="mb-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white rounded-3xl p-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">우리의 비전</h2>
            <p className="text-xl md:text-2xl leading-relaxed text-white/80">
              다락방창고는 개인과 기업 고객에게 안전하고 편리한 보관 공간을 제공하여,
              공간 활용의 새로운 기준을 만들어갑니다. 24시간 무인 운영 시스템과
              최첨단 보안 시설로 고객의 소중한 물건을 지키겠습니다.
            </p>
          </div>
        </div>

        {/* Company Info */}
        <div className="mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            회사 정보
          </h2>
          <Card className="border-0 shadow-lg rounded-2xl max-w-3xl mx-auto">
            <CardContent className="p-10">
              <div className="space-y-6">
                <div className="flex py-4 border-b border-gray-100">
                  <div className="w-32 font-semibold text-gray-700">회사명</div>
                  <div className="flex-1 text-gray-900">다락방창고 주식회사</div>
                </div>
                <div className="flex py-4 border-b border-gray-100">
                  <div className="w-32 font-semibold text-gray-700">대표이사</div>
                  <div className="flex-1 text-gray-900">홍길동</div>
                </div>
                <div className="flex py-4 border-b border-gray-100">
                  <div className="w-32 font-semibold text-gray-700">사업자번호</div>
                  <div className="flex-1 text-gray-900">000-00-00000</div>
                </div>
                <div className="flex py-4 border-b border-gray-100">
                  <div className="w-32 font-semibold text-gray-700">주소</div>
                  <div className="flex-1 text-gray-900">서울특별시 강남구 테헤란로 123</div>
                </div>
                <div className="flex py-4 border-b border-gray-100">
                  <div className="w-32 font-semibold text-gray-700">전화</div>
                  <div className="flex-1 text-gray-900">1588-0000</div>
                </div>
                <div className="flex py-4 border-b border-gray-100">
                  <div className="w-32 font-semibold text-gray-700">이메일</div>
                  <div className="flex-1 text-gray-900">info@warehouse.com</div>
                </div>
                <div className="flex py-4">
                  <div className="w-32 font-semibold text-gray-700">설립일</div>
                  <div className="flex-1 text-gray-900">2019년 1월 1일</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Location */}
        <div className="mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            오시는 길
          </h2>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps?q=서울특별시+서초구+방배동+511-36&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="회사 위치"
            />
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white rounded-3xl p-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            다락방창고와 함께하세요
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/80">
            안전하고 편리한 보관 공간을 경험해보세요
          </p>
          <Button asChild size="lg" className="h-14 px-10 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full text-lg">
            <Link href="/storage-sizes">
              보관 사이즈 보기
            </Link>
          </Button>
        </div>
        </div>
      </div>
    </div>
  )
}
