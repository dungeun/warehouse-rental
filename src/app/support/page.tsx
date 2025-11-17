import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/ui/page-hero"
import Link from "next/link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function SupportPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="고객 지원"
        title="자주 묻는 질문"
        subtitle="다락방창고 이용에 대해 궁금한 점을 확인하세요. 언제든지 문의해 주세요"
      />

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <Accordion type="single" collapsible className="space-y-6">
            {/* 보안 문제 */}
            <AccordionItem value="item-1" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q1. 보안은 어떻게 관리되나요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground space-y-2">
                <p>다락방창고는 3중 보안 시스템으로 고객님의 소중한 물품을 안전하게 보관합니다:</p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>24시간 CCTV 녹화 및 모니터링</li>
                  <li>고객 전용 출입 통제 시스템 (개별 출입카드)</li>
                  <li>각 보관함마다 개별 잠금장치</li>
                  <li>SECOM/ADT 연동 보안 시스템</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            {/* 입출고 */}
            <AccordionItem value="item-2" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q2. 물품 입출고는 어떻게 하나요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>24시간 언제든지 자유롭게 이용 가능합니다. 개인 출입카드로 출입하시면 됩니다.</p>
                <p className="mt-2">입출고 시 무료 주차가 가능하며, 대형 물품 운반을 위한 카트도 무료로 제공됩니다.</p>
              </AccordionContent>
            </AccordionItem>

            {/* 추천 보관 물품 */}
            <AccordionItem value="item-3" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q3. 어떤 물품을 보관하면 좋나요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-foreground mb-1">✓ 보관 가능 물품</p>
                    <ul className="list-disc list-inside ml-2 space-y-1">
                      <li>가정용품: 가구, 가전제품, 의류, 침구류</li>
                      <li>취미용품: 자전거, 골프채, 캠핑장비, 낚시용품</li>
                      <li>사무용품: 서류, 재고, 비품</li>
                      <li>계절용품: 겨울옷, 히터, 선풍기 등</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-destructive mb-1">✗ 보관 불가 물품</p>
                    <ul className="list-disc list-inside ml-2 space-y-1">
                      <li>현금, 귀금속, 유가증권 등 고가 물품</li>
                      <li>휘발성, 폭발성 물질</li>
                      <li>동식물 및 부패하기 쉬운 물품</li>
                      <li>불법 물품 및 위험물</li>
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* 상담 및 견적 */}
            <AccordionItem value="item-4" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q4. 상담 및 견적은 어떻게 받나요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>온라인 예약 문의를 통해 상담 신청하시면, 담당자가 24시간 내에 연락드립니다.</p>
                <p className="mt-2">현장 방문 상담도 가능하며, 사전 예약 시 더욱 신속한 상담이 가능합니다.</p>
                <Link href="/reservation" className="inline-block mt-3">
                  <Button variant="link" className="px-0">
                    예약 문의하기 →
                  </Button>
                </Link>
              </AccordionContent>
            </AccordionItem>

            {/* 현장 견학 */}
            <AccordionItem value="item-5" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q5. 현장 견학은 가능한가요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>네, 가능합니다. 사전 예약 후 방문하시면 실제 보관 공간을 둘러보실 수 있습니다.</p>
                <p className="mt-2">영업시간: 평일 09:00 ~ 18:00 (토요일 예약제 운영)</p>
              </AccordionContent>
            </AccordionItem>

            {/* 온도 관리 */}
            <AccordionItem value="item-6" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q6. 여름철 온도 관리는 어떻게 되나요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>실내형 창고는 항온항습 시설로 연중 쾌적한 온도(20~25℃)와 습도(40~60%)를 유지합니다.</p>
                <p className="mt-2">실외형 창고는 단열재와 개별 환기구로 고온을 방지하며, 직사광선을 차단하는 구조입니다.</p>
              </AccordionContent>
            </AccordionItem>

            {/* 습기 문제 */}
            <AccordionItem value="item-7" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q7. 장마철 습기 문제는 없나요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>실내형: 항습 시설로 습도를 자동 조절하여 곰팡이나 결로 걱정이 없습니다.</p>
                <p className="mt-2">실외형: 개별 환기구와 단열재로 결로를 방지하며, 바닥이 지면과 분리되어 습기로부터 보호됩니다.</p>
              </AccordionContent>
            </AccordionItem>

            {/* 주차 */}
            <AccordionItem value="item-8" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q8. 물품 보관 후 주차가 가능한가요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>입출고 시에만 무료 주차가 가능합니다. 장기 주차는 불가능합니다.</p>
                <p className="mt-2">물품을 싣고 내리는 동안 충분한 시간을 드리고 있으니 여유있게 이용하세요.</p>
              </AccordionContent>
            </AccordionItem>

            {/* 오토바이/전동자전거 */}
            <AccordionItem value="item-9" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q9. 오토바이나 전동자전거도 보관되나요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>엔진이 구동되는 오토바이와 전동자전거는 안전상의 이유로 보관이 불가능합니다.</p>
                <p className="mt-2">일반 자전거는 보관 가능합니다.</p>
              </AccordionContent>
            </AccordionItem>

            {/* 계약 기간 */}
            <AccordionItem value="item-10" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q10. 계약 기간은 어떻게 되나요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>최소 1개월 단위로 계약 가능하며, 자동 연장됩니다.</p>
                <p className="mt-2">장기 계약 시 할인 혜택이 있으며, 3개월 이상 계약 시 추가 할인이 적용됩니다.</p>
              </AccordionContent>
            </AccordionItem>

            {/* 계약 비용 */}
            <AccordionItem value="item-11" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q11. 계약 시 필요한 비용은?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <ul className="space-y-2">
                  <li>• 보증금: 월 이용료의 100% (계약 종료 시 전액 환불)</li>
                  <li>• 첫 달 이용료</li>
                  <li>• 관리비: 월 이용료에 포함</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            {/* 중도 해약 */}
            <AccordionItem value="item-12" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q12. 중도 해약 시 위약금이 있나요?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>위약금은 없습니다. 단, 해지 희망일 7일 전에 미리 알려주셔야 합니다.</p>
                <p className="mt-2">남은 기간에 대한 이용료는 일할 계산하여 환불해 드립니다.</p>
              </AccordionContent>
            </AccordionItem>

            {/* 계약 서류 */}
            <AccordionItem value="item-13" className="bg-white border-0 rounded-2xl px-8 py-2 shadow-lg hover:shadow-xl transition-all duration-300">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Q13. 계약 시 필요한 서류는?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <ul className="space-y-1">
                  <li>• 개인: 신분증 (주민등록증, 운전면허증)</li>
                  <li>• 법인: 사업자등록증, 법인인감증명서, 대표자 신분증</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* 보관 가능/불가 물품 섹션 */}
      <section className="py-24 bg-gray-50">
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

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white rounded-3xl mx-4 md:mx-8 mb-8">
        <div className="container mx-auto px-4 text-center">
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
