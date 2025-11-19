import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section - 쏘카 스타일 */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        {/* 배경 영상 - 유튜브 */}
        <div className="absolute inset-0 w-full h-full opacity-70 pointer-events-none overflow-hidden">
          <iframe
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] scale-[1.1]"
            src="https://www.youtube.com/embed/rdLAdWaRyYE?autoplay=1&mute=1&loop=1&playlist=rdLAdWaRyYE&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&vq=hd1080"
            title="Background Video"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/20 to-gray-900/50" />

        <div className="container relative z-10 mx-auto px-4 text-center py-32">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 text-white">
            Lifetime Storage
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-12 max-w-3xl mx-auto font-light">
            라이프타임 창고형 스토리지 플랫폼, 다락방창고
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/reservation">
              <Button size="lg" className="text-lg w-full sm:w-auto h-14 px-8 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full">
                예약 문의하기
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section - 쏘카 스타일 */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              왜 <span className="text-primary">다락방창고</span>인가요?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              선진화된 보관 환경과 체계적인 운영 시스템으로 안전하고 편리한 보관 공간을 제공합니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 24시간 이용 */}
            <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">24시간 이용</h3>
              <p className="text-gray-600 leading-relaxed">
                언제든지 자유롭게 출입 가능한 무인 운영 시스템
              </p>
            </div>

            {/* CCTV 보안 */}
            <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">CCTV 보안</h3>
              <p className="text-gray-600 leading-relaxed">
                24시간 CCTV 녹화 및 실시간 모니터링으로 안전 보장
              </p>
            </div>

            {/* 항온항습 */}
            <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">항온항습</h3>
              <p className="text-gray-600 leading-relaxed">
                실내형 창고는 항온항습 시설로 최적의 보관 환경 제공
              </p>
            </div>

            {/* 무료 주차 */}
            <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">무료 주차</h3>
              <p className="text-gray-600 leading-relaxed">
                물품 입출고 시 무료 주차 공간 제공
              </p>
            </div>

            {/* 합리적 가격 */}
            <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">합리적 가격</h3>
              <p className="text-gray-600 leading-relaxed">
                최소 월 5만원부터 다양한 크기 선택 가능
              </p>
            </div>

            {/* 간편 계약 */}
            <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">간편 계약</h3>
              <p className="text-gray-600 leading-relaxed">
                한 달 단위 계약으로 부담 없이 시작
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Storage Types Section - 쏘카 스타일 실외형 */}
      <section className="relative py-24 text-white overflow-hidden">
        {/* 배경 이미지 */}
        <div className="absolute inset-0">
          <img
            src="/images/darack_banner.png"
            alt="보관 공간"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/85 via-gray-800/80 to-gray-900/85" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              나만의 보관 공간
            </h2>
            <p className="text-xl text-white/80">
              안전하고 편리한 실외형 보관창고
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 md:p-12 hover:bg-white/15 transition-all duration-300">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">실외형 보관창고</h3>
              <p className="text-xl text-white/90 mb-8">도심 속 나대지에 위치한 경제적인 보관 공간</p>

              <div className="grid md:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg">특허 디자인 보관창고 사용</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg">단열재와 개별 환기구로 결로 방지</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg">24시간 CCTV 보안</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg">대형 물품, 건설 자재 보관에 적합</span>
                </div>
              </div>

              <Link href="/storage-sizes#outdoor">
                <Button size="lg" className="w-full md:w-auto h-14 px-10 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full text-lg">
                  보관 사이즈 보기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section - 쏘카 스타일 */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              이런 분들께 <span className="text-primary">추천</span>합니다
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              개인부터 기업까지 다양한 용도로 활용하세요
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* 개인 고객 */}
            <div className="group relative rounded-3xl overflow-hidden bg-gray-900 h-[500px] cursor-pointer">
              <img
                src="/images/use-cases/darack_personal.jpg"
                alt="개인 고객"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

              <div className="absolute top-8 left-8 right-8">
                <h3 className="text-3xl font-bold text-white mb-3">개인 고객</h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  계절용 짐부터 취미용품 보관, 이사준비까지 원하는 만큼 경제적인 서비스
                </p>
              </div>

              <div className="absolute bottom-8 right-8">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg className="w-6 h-6 text-white group-hover:text-primary transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 가정 고객 */}
            <div className="group relative rounded-3xl overflow-hidden bg-gray-900 h-[500px] cursor-pointer">
              <img
                src="/images/use-cases/darack_house.png"
                alt="가정 고객"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

              <div className="absolute top-8 left-8 right-8">
                <h3 className="text-3xl font-bold text-white mb-3">가정 고객</h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  좁은 집의 공간 확보, 인테리어·아이용품 임시 보관까지 여유로운 홈 스토리지 서비스
                </p>
              </div>

              <div className="absolute bottom-8 right-8">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg className="w-6 h-6 text-white group-hover:text-primary transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* 기업 고객 */}
            <div className="group relative rounded-3xl overflow-hidden bg-gray-900 h-[500px] cursor-pointer">
              <img
                src="/images/use-cases/darack_office.png"
                alt="기업 고객"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

              <div className="absolute top-8 left-8 right-8">
                <h3 className="text-3xl font-bold text-white mb-3">기업 고객</h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  사무용품·재고부터 계절상품, 공구·장비까지 대량 보관을 위한 비즈니스 스토리지 서비스
                </p>
              </div>

              <div className="absolute bottom-8 right-8">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white transition-all duration-300">
                  <svg className="w-6 h-6 text-white group-hover:text-primary transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - 쏘카 스타일 */}
      <section className="relative py-32 text-white overflow-hidden">
        {/* 배경 이미지 */}
        <div className="absolute inset-0">
          <img
            src="/images/darack_lastbanner.jpg"
            alt="지금 시작하세요"
            className="w-full h-full object-cover object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/85 via-gray-800/80 to-gray-900/85" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            지금 바로 시작하세요
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/80 max-w-3xl mx-auto leading-relaxed">
            간편한 온라인 예약으로 당일부터 이용 가능합니다
            <br />
            궁금한 점이 있으시면 언제든지 문의해 주세요
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/reservation">
              <Button size="lg" className="text-lg w-full sm:w-auto h-14 px-10 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full">
                예약 문의하기
              </Button>
            </Link>
            <Link href="/support">
              <Button size="lg" variant="outline" className="text-lg w-full sm:w-auto h-14 px-10 bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold rounded-full">
                자주 묻는 질문
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
