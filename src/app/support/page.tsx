import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/ui/page-hero"
import Link from "next/link"

export default function SupportPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="고객 지원"
        title="고객지원"
        subtitle="다락방창고 이용에 대해 궁금한 점을 확인하세요"
      />

      {/* 보관 가능/불가 물품 섹션 */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">보관 가능 물품 안내</h2>
            <p className="text-lg text-gray-600">안전한 보관을 위해 일부 물품은 제한될 수 있습니다</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* 보관 가능 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
              <CardContent className="p-10">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-green-700">보관 가능 물품</h3>
                </div>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-semibold mb-2">가정용품</p>
                    <p className="text-muted-foreground">가구, 가전제품, 의류, 침구류, 주방용품</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">취미용품</p>
                    <p className="text-muted-foreground">자전거, 골프채, 캠핑장비, 스키, 낚시용품</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">사무용품</p>
                    <p className="text-muted-foreground">서류, 재고상품, 사무집기, 비품</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">기타</p>
                    <p className="text-muted-foreground">작업공구, 건설자재, 타이어, 계절용품</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 보관 불가 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
              <CardContent className="p-10">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-red-700">보관 불가 물품</h3>
                </div>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="font-semibold mb-2">고가품</p>
                    <p className="text-muted-foreground">현금, 귀금속, 유가증권, 통장, 미술품</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">위험물</p>
                    <p className="text-muted-foreground">휘발성, 가연성, 폭발성 물질 (가스, 신나, 화약)</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">엔진 구동 기기</p>
                    <p className="text-muted-foreground">오토바이, 전동자전거, 자동차</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">기타</p>
                    <p className="text-muted-foreground">동식물, 부패물, 악취물, 독극물, 불법물품</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center">
              오시는 길
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-stretch">
              {/* 지도 */}
              <div className="rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps?q=서울특별시+서초구+방배동+511-36&output=embed"
                  width="100%"
                  height="100%"
                  className="min-h-[500px] md:min-h-[600px]"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="찾아오시는 길"
                />
              </div>

              {/* 방문 안내 */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">📍 주소</h3>
                  <p className="text-lg text-gray-700">서울특별시 서초구 방배동 511-36</p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">🚗 자차 방문</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">•</span>
                      <span>남부순환로 방배역 방면 이용</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">•</span>
                      <span>대형 차량 진입 가능</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">🚇 대중교통</h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">•</span>
                      <span>지하철 7호선 방배역 하차 후 도보 10분</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2 font-bold">•</span>
                      <span>버스 정류장에서 도보 5분 거리</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-blue-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">⏰ 운영 시간</h3>
                  <p className="text-gray-700 mb-2">24시간 무인 운영 시스템</p>
                  <p className="text-sm text-gray-600 mb-4">스마트 출입증으로 언제든지 방문 가능합니다</p>
                  <div className="pt-4 border-t border-blue-200">
                    <p className="text-sm text-gray-600 mb-1">📞 문의 전화</p>
                    <p className="text-lg font-semibold text-gray-900">010-5415-2627</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/use-cases/darack_house.png"
            alt="문의하기"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/85 via-gray-800/80 to-gray-900/85" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            더 궁금하신 점이 있으신가요?
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/80 max-w-2xl mx-auto">
            언제든지 문의해 주시면 친절하게 안내해 드리겠습니다
          </p>
          <Link href="/reservation">
            <Button size="lg" className="h-14 px-10 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full text-lg">
              1:1 문의하기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
