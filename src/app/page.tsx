import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-primary/5">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        <div className="container relative z-10 mx-auto px-4 text-center py-20">
          <Badge className="mb-4 text-sm">셀프스토리지 전문 기업</Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            나만의 두 번째 공간
            <br />
            <span className="text-primary">다락방창고</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            집보다 깨끗하고, 집보다 편리하고, 집보다 안전한
            <br />
            <span className="font-semibold text-foreground">24시간 이용 가능한 프리미엄 셀프스토리지</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/storage-sizes">
              <Button size="lg" className="text-lg w-full sm:w-auto">
                보관 사이즈 보기
              </Button>
            </Link>
            <Link href="/reservation">
              <Button size="lg" variant="outline" className="text-lg w-full sm:w-auto">
                예약 문의
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              왜 다락방창고인가요?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              선진화된 보관 환경과 체계적인 운영 시스템으로 안전하고 편리한 보관 공간을 제공합니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">24시간 이용</h3>
                <p className="text-muted-foreground">
                  언제든지 자유롭게 출입 가능한 무인 운영 시스템
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">CCTV 보안</h3>
                <p className="text-muted-foreground">
                  24시간 CCTV 녹화 및 실시간 모니터링으로 안전 보장
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">항온항습</h3>
                <p className="text-muted-foreground">
                  실내형 창고는 항온항습 시설로 최적의 보관 환경 제공
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">무료 주차</h3>
                <p className="text-muted-foreground">
                  물품 입출고 시 무료 주차 공간 제공
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">합리적 가격</h3>
                <p className="text-muted-foreground">
                  최소 월 5만원부터 다양한 크기 선택 가능
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">간편 계약</h3>
                <p className="text-muted-foreground">
                  한 달 단위 계약으로 부담 없이 시작
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Storage Types Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              다양한 보관 공간
            </h2>
            <p className="text-lg text-muted-foreground">
              용도에 맞는 실내형 또는 실외형 창고를 선택하세요
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-8 text-white">
                <Badge className="mb-4 bg-white text-blue-700">실내형</Badge>
                <h3 className="text-3xl font-bold mb-4">실내형 셀프스토리지</h3>
                <p className="mb-6 text-blue-50">도심 속 빌딩에 위치한 쾌적한 보관 환경</p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    항온항습 기능으로 최적의 보관 환경
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    주차장과 바로 연결
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    CCTV, 개별 잠금장치로 안전
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    의류, 가구, 전자제품 보관에 최적
                  </li>
                </ul>

                <Link href="/storage-sizes#indoor">
                  <Button className="w-full bg-white text-blue-700 hover:bg-blue-50">
                    실내형 사이즈 보기
                  </Button>
                </Link>
              </div>
            </Card>

            <Card className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-br from-green-500 to-green-700 p-8 text-white">
                <Badge className="mb-4 bg-white text-green-700">실외형</Badge>
                <h3 className="text-3xl font-bold mb-4">실외형 보관창고</h3>
                <p className="mb-6 text-green-50">도심 속 나대지에 위치한 경제적인 보관 공간</p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    특허 디자인 보관창고 사용
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    단열재와 개별 환기구로 결로 방지
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    24시간 CCTV 보안
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    대형 물품, 건설 자재 보관에 적합
                  </li>
                </ul>

                <Link href="/storage-sizes#outdoor">
                  <Button className="w-full bg-white text-green-700 hover:bg-green-50">
                    실외형 사이즈 보기
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              이런 분들께 추천합니다
            </h2>
            <p className="text-lg text-muted-foreground">
              개인부터 기업까지 다양한 용도로 활용하세요
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">개인 고객</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• 계절용품 보관 (겨울옷, 캠핑용품 등)</li>
                  <li>• 이사 시 짐 임시 보관</li>
                  <li>• 취미용품 보관 (자전거, 골프채 등)</li>
                  <li>• 유학/군 입대 시 짐 보관</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">가정 고객</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• 인테리어 시 짐 임시 보관</li>
                  <li>• 좁은 집에서 공간 확보</li>
                  <li>• 아이 물품 정리 보관</li>
                  <li>• 부모님 유품 보관</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">기업 고객</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• 사무용품 및 재고 보관</li>
                  <li>• 계절 상품 보관</li>
                  <li>• 중요 서류 보관</li>
                  <li>• 건설 장비 및 공구 보관</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            지금 바로 시작하세요
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            간편한 온라인 예약으로 당일부터 이용 가능합니다
            <br />
            궁금한 점이 있으시면 언제든지 문의해 주세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/reservation">
              <Button size="lg" variant="secondary" className="text-lg w-full sm:w-auto">
                예약 문의하기
              </Button>
            </Link>
            <Link href="/support">
              <Button size="lg" variant="outline" className="text-lg w-full sm:w-auto bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                자주 묻는 질문
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
