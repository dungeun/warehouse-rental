import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function FranchisePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="mb-6 text-sm px-6 py-2 bg-primary hover:bg-primary/90 text-white border-0">창업 안내</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              다락방창고와 함께
              <br />
              안정적인 수익을 만드세요
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
              10~20년 장기적으로 운영 가능한 셀프스토리지 사업
              <br />
              토지와 건물이 있다면 지금 바로 시작하세요
            </p>
            <Link href="/reservation">
              <Button size="lg" className="text-lg h-14 px-10 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full">
                창업 상담 신청
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 추천 대상 */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              이런 분께 추천합니다
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              다락방창고 창업으로 안정적인 부동산 수익을 만들어보세요
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">토지·건물 보유자</h3>
                <p className="text-sm text-muted-foreground">
                  공실 문제로 고민하시는 분
                  <br />
                  건물 가치 하락이 걱정되는 분
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">안정 수익 희망자</h3>
                <p className="text-sm text-gray-600">
                  노후에 꼬박꼬박
                  <br />
                  월세를 받고 싶은 분
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">장기 운영 희망자</h3>
                <p className="text-sm text-gray-600">
                  10~20년 장기적으로
                  <br />
                  안정적으로 운영하고 싶은 분
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 rounded-2xl">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">사업 모색 중</h3>
                <p className="text-sm text-gray-600">
                  자금은 있으나
                  <br />
                  뭘 해야 할지 고민하시는 분
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 사업 유형 */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              사업 유형
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              공간과 자본에 맞는 최적의 사업 모델을 선택하세요
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* 실내형 셀프스토리지 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
              <CardContent className="p-10">
                <Badge className="mb-4">실내형</Badge>
                <h3 className="text-2xl font-bold mb-4">실내형 셀프스토리지</h3>
                <p className="text-muted-foreground mb-6">
                  공실 문제와 건물 가치 하락으로 고민하는 분께 추천
                </p>

                <div className="space-y-4">
                  <div>
                    <p className="font-semibold mb-2">건물 조건</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• 차량 진입이 가능한 지하 건물</li>
                      <li>• 엘리베이터가 있는 건물 (5층 이하)</li>
                      <li>• 최소 30평 이상</li>
                      <li>• 전용 주차 1대 가능</li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold mb-2">장점</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• 임대료 미납 없이 장기적인 수익</li>
                      <li>• 최소한의 인력으로 무인 운영</li>
                      <li>• 10년 이상 장기 수익 기대</li>
                      <li>• 항온항습 시설로 프리미엄 차별화</li>
                    </ul>
                  </div>

                  <div className="pt-4">
                    <div className="bg-primary/5 rounded-lg p-4">
                      <p className="text-sm font-medium mb-2">투자 예시 (전용 50평 기준)</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <p className="text-muted-foreground">초기 투자</p>
                          <p className="font-bold text-lg">1억원</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">월 예상 수익</p>
                          <p className="font-bold text-lg">420~570만원</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">* 가동률 70% 기준, 지역별 상이</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 실외형 보관창고 */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl">
              <CardContent className="p-10">
                <Badge className="mb-4 bg-green-100 text-green-700">실외형</Badge>
                <h3 className="text-2xl font-bold mb-4">실외형 보관창고</h3>
                <p className="text-muted-foreground mb-6">
                  도심 속 나대지를 활용한 경제적인 창고 사업
                </p>

                <div className="space-y-4">
                  <div>
                    <p className="font-semibold mb-2">토지 조건</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• 도심 접근성이 좋은 나대지</li>
                      <li>• 최소 100평 이상</li>
                      <li>• 차량 진출입 가능</li>
                      <li>• 전기 인입 가능</li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold mb-2">장점</p>
                    <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                      <li>• 초기 투자 비용 상대적으로 저렴</li>
                      <li>• 특허 디자인 컨테이너 사용</li>
                      <li>• 단열재로 사계절 보관 최적화</li>
                      <li>• 토지 활용도 극대화</li>
                    </ul>
                  </div>

                  <div className="pt-4">
                    <div className="bg-green-50 rounded-lg p-4">
                      <p className="text-sm font-medium mb-2">투자 예시 (100평 토지 기준)</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <p className="text-muted-foreground">컨테이너 설치</p>
                          <p className="font-bold text-lg">5천만원~</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">월 예상 수익</p>
                          <p className="font-bold text-lg">300~400만원</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">* 가동률 70% 기준, 지역별 상이</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 투자형 보관컨테이너 */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50">
            <CardContent className="p-12 md:p-16">
              <Badge className="mb-6 bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 border-0">특별 프로그램</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">투자형 보관컨테이너</h2>
              <p className="text-lg md:text-xl text-gray-600 mb-8">
                천만원으로 시작하는 새로운 부동산 비즈니스
              </p>

              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  다락방창고에서 사용할 보관컨테이너를 구입하여 매월 고정적인 수익을 10년간 수령하는 투자 플랜입니다.
                  토지 개발부터 설치 및 관리 운영은 다락방창고에서 실시하며, 투자자님은 렌탈 회사가 되는 것입니다.
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-6 border">
                    <h4 className="font-semibold mb-3">투자 조건</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>최소 투자금: 1천만원</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>계약 기간: 10년</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>운영 이율: 연 18%</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>실질 이율: 연 10%</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-lg p-6 border">
                    <h4 className="font-semibold mb-3">투자 특징</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>10년간 안정적이고 고정적인 수익</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>매월 렌탈비 고정 지급</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>10년 후 잔가 보상 및 컨테이너 매입</span>
                      </li>
                      <li className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>운영 관리는 다락방창고에서 전담</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-amber-500 text-white rounded-lg p-6 text-center">
                  <p className="text-sm mb-2">매월 받는 고정 수익 (예시)</p>
                  <p className="text-4xl font-bold mb-1">약 15만원</p>
                  <p className="text-sm opacity-90">1천만원 투자 시 연 10% 기준</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 창업 컨설팅 절차 */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              창업 컨설팅 진행 절차
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              체계적인 창업 지원으로 성공적인 사업을 시작하세요
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '1', title: '상담 신청', desc: '온라인 또는 전화로 창업 상담 신청' },
                { step: '2', title: '현장 실사', desc: '건물 도면 제출 및 현장 방문 실사 진행' },
                { step: '3', title: '사업성 검토', desc: '공간 설계 및 수익률 시뮬레이션 제공' },
                { step: '4', title: '계약 및 오픈', desc: '계약 체결 후 시공 및 운영 교육' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <Card className="mt-16 border-0 shadow-lg rounded-2xl">
              <CardContent className="p-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">유료 컨설팅 안내</h4>
                    <p className="text-sm text-muted-foreground">
                      셀프스토리지 사업은 누구나 쉽게 할 수 있지만, 5년, 10년, 20년 지속하려면 체계적인 준비가 필요합니다.
                      제대로 된 사업성 검토와 수익률 분석을 위해 유료 컨설팅으로 진행됩니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            다락방창고와 함께 시작하세요
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/80 max-w-2xl mx-auto leading-relaxed">
            10년 이상의 노하우와 체계적인 운영 시스템으로
            <br />
            성공적인 셀프스토리지 사업을 지원합니다
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/reservation">
              <Button size="lg" className="text-lg h-14 px-10 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full">
                창업 상담 신청
              </Button>
            </Link>
            <Link href="/support">
              <Button size="lg" variant="outline" className="text-lg h-14 px-10 bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold rounded-full">
                자주 묻는 질문
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
