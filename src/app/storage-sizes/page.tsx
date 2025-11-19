'use client'

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/ui/page-hero"
import Link from "next/link"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function StorageSizesPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="보관 사이즈 안내"
        title="보관 사이즈"
        subtitle="우체국 5호 박스를 기준으로 다양한 크기의 보관 공간을 제공합니다. 용도에 맞는 사이즈를 선택하세요"
      />

      {/* Outdoor Storage Sizes - SOCAR 스타일 */}
      <section id="outdoor" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              실외형 보관 사이즈
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              특허 디자인 컨테이너로 경제적인 대형 물품 보관
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* A10 Outdoor */}
            <Card className="border border-gray-200 rounded-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <Badge variant="outline" className="text-lg px-4 py-1.5 border-2">A10</Badge>
                  <Badge className="bg-primary/10 text-primary border-0">인기</Badge>
                </div>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-primary mb-2">0.4평</div>
                  <div className="text-sm text-gray-500">1.1 × 1.1 × 2.3m</div>
                </div>
                <div className="mb-6 p-4 bg-primary/5 rounded-xl">
                  <p className="text-sm font-semibold text-gray-900">우체국 5호: 24개</p>
                </div>
                <ul className="space-y-3 text-sm text-gray-600 mb-8">
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>자전거, 식탁(2인), 퀸 매트리스</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>소형냉장고(폭 90cm 이하)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>스몰비즈니스 창고</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full h-12 rounded-full font-semibold">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A05 Outdoor */}
            <Card className="border border-gray-200 rounded-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <Badge variant="outline" className="text-lg px-4 py-1.5 border-2">A05</Badge>
                  <Badge className="bg-primary/10 text-primary border-0">추천</Badge>
                </div>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-primary mb-2">0.8평</div>
                  <div className="text-sm text-gray-500">1.1 × 2.3 × 2.3m</div>
                </div>
                <div className="mb-6 p-4 bg-primary/5 rounded-xl">
                  <p className="text-sm font-semibold text-gray-900">우체국 5호: 60개</p>
                </div>
                <ul className="space-y-3 text-sm text-gray-600 mb-8">
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>킹 매트리스, 가전제품</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>냉장고(폭 90cm 이하)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>1톤 트럭 분량의 물건 보관</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full h-12 rounded-full font-semibold">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A03 */}
            <Card className="border border-gray-200 rounded-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <Badge variant="outline" className="text-lg px-4 py-1.5 border-2">A03</Badge>
                  <span className="text-sm text-gray-500">중형</span>
                </div>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-primary mb-2">1.3평</div>
                  <div className="text-sm text-gray-500">1.9 × 2.3 × 2.3m</div>
                </div>
                <div className="mb-6 p-4 bg-primary/5 rounded-xl">
                  <p className="text-sm font-semibold text-gray-900">우체국 5호: 120개</p>
                </div>
                <ul className="space-y-3 text-sm text-gray-600 mb-8">
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>대형냉장고, 김치냉장고</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>옷장, 소파, 대형 가구</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>1톤 트럭 이상 분량</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full h-12 rounded-full font-semibold">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A02 */}
            <Card className="border border-gray-200 rounded-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <Badge variant="outline" className="text-lg px-4 py-1.5 border-2">A02</Badge>
                  <span className="text-sm text-gray-500">대형</span>
                </div>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-primary mb-2">2.0평</div>
                  <div className="text-sm text-gray-500">3.0 × 2.3 × 2.3m</div>
                </div>
                <div className="mb-6 p-4 bg-primary/5 rounded-xl">
                  <p className="text-sm font-semibold text-gray-900">우체국 5호: 150개</p>
                </div>
                <ul className="space-y-3 text-sm text-gray-600 mb-8">
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>대형 가구, 모든 가전제품</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>대형냉장고, 김치냉장고</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>2.5톤 트럭 한 대분 보관</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full h-12 rounded-full font-semibold">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A01 */}
            <Card className="border border-gray-200 rounded-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <Badge variant="outline" className="text-lg px-4 py-1.5 border-2">A01</Badge>
                  <span className="text-sm text-gray-500">특대형</span>
                </div>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-primary mb-2">4.1평</div>
                  <div className="text-sm text-gray-500">6.0 × 2.3 × 2.3m</div>
                </div>
                <div className="mb-6 p-4 bg-primary/5 rounded-xl">
                  <p className="text-sm font-semibold text-gray-900">우체국 5호: 300개</p>
                </div>
                <ul className="space-y-3 text-sm text-gray-600 mb-8">
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>아파트 이삿짐</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>대형 비즈니스 창고</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2 font-bold">•</span>
                    <span>5톤 탑차 한 대분 보관</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full h-12 rounded-full font-semibold">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 실제 컨테이너 사진 슬라이더 */}
      <section className="py-24 bg-gray-50 w-full">
        <div className="text-center mb-20 container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            다락방창고 갤러리
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            깔끔하고 안전한 다락방창고의 컨테이너를 직접 확인하세요
          </p>
        </div>

        <div className="w-full">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="pb-16"
          >
            {/* 사진 1 - 전경 */}
            <SwiperSlide>
              <div className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 h-[500px]">
                <img
                  src="/images/containers/container-1.jpg"
                  alt="전경 사진 1"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white">전경 1</h3>
                  <p className="text-white/90 text-sm mt-2">시설 전경</p>
                </div>
              </div>
            </SwiperSlide>

            {/* 사진 2 - 전경 */}
            <SwiperSlide>
              <div className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 h-[500px]">
                <img
                  src="/images/containers/container-2.jpg"
                  alt="전경 사진 2"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white">전경 2</h3>
                  <p className="text-white/90 text-sm mt-2">시설 전경</p>
                </div>
              </div>
            </SwiperSlide>

            {/* 사진 3 - 전경 */}
            <SwiperSlide>
              <div className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 h-[500px]">
                <img
                  src="/images/containers/container-3.jpg"
                  alt="전경 사진 3"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white">전경 3</h3>
                  <p className="text-white/90 text-sm mt-2">시설 전경</p>
                </div>
              </div>
            </SwiperSlide>

            {/* 사진 4 - 컨테이너 외관 */}
            <SwiperSlide>
              <div className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 h-[500px]">
                <img
                  src="/images/containers/container-4.jpg"
                  alt="컨테이너 외관"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white">컨테이너 외관</h3>
                  <p className="text-white/90 text-sm mt-2">특허 디자인 컨테이너</p>
                </div>
              </div>
            </SwiperSlide>

            {/* 사진 5 - 컨테이너 내부 */}
            <SwiperSlide>
              <div className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 h-[500px]">
                <img
                  src="/images/containers/container-5.jpg"
                  alt="컨테이너 내부"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white">컨테이너 내부</h3>
                  <p className="text-white/90 text-sm mt-2">청결한 보관 공간</p>
                </div>
              </div>
            </SwiperSlide>

            {/* 사진 6 - 스마트 출입구 */}
            <SwiperSlide>
              <div className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 h-[500px]">
                <img
                  src="/images/containers/container-6.jpg"
                  alt="스마트 출입구"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold text-white">스마트 출입구</h3>
                  <p className="text-white/90 text-sm mt-2">자물쇠로 안전하게</p>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

      {/* CTA Section - SOCAR 스타일 */}
      <section className="relative py-24 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/darack_banner.png"
            alt="예약 문의"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/85 via-gray-800/80 to-gray-900/85" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            어떤 사이즈가 필요하신가요?
          </h2>
          <p className="text-xl md:text-2xl mb-12 text-white/80 max-w-3xl mx-auto leading-relaxed">
            보관할 물품의 양과 크기에 맞는 창고를 선택하세요
            <br />
            궁금한 점이 있으시면 언제든지 문의해 주세요
          </p>
          <Link href="/reservation">
            <Button size="lg" className="text-lg h-14 px-10 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full">
              예약 문의하기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
