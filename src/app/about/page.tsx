import { PageHero } from '@/components/ui/page-hero'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="이용 안내"
        title="다락방창고 이용 방법"
        subtitle="간편한 예약부터 24시간 자유로운 이용까지, 다락방창고의 모든 서비스를 안내해드립니다"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* How to Use Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">
            이용 절차
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {/* Step 1 */}
            <Card className="text-center border-2 hover:border-primary/50 transition-all">
              <CardContent className="pt-8 pb-8">
                <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="text-xl font-bold mb-2">창고 선택</h3>
                <p className="text-muted-foreground">
                  용도와 크기에 맞는 창고를 선택하세요
                </p>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="text-center border-2 hover:border-primary/50 transition-all">
              <CardContent className="pt-8 pb-8">
                <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="text-xl font-bold mb-2">온라인 예약</h3>
                <p className="text-muted-foreground">
                  원하는 기간을 선택하고 예약하세요
                </p>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="text-center border-2 hover:border-primary/50 transition-all">
              <CardContent className="pt-8 pb-8">
                <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="text-xl font-bold mb-2">결제 완료</h3>
                <p className="text-muted-foreground">
                  카드 또는 계좌이체로 결제하세요
                </p>
              </CardContent>
            </Card>

            {/* Step 4 */}
            <Card className="text-center border-2 hover:border-primary/50 transition-all">
              <CardContent className="pt-8 pb-8">
                <div className="w-20 h-20 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4">
                  4
                </div>
                <h3 className="text-xl font-bold mb-2">바로 이용</h3>
                <p className="text-muted-foreground">
                  스마트 출입증으로 24시간 자유롭게
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center">
            서비스 특징
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2 hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center">
                  <span className="text-primary mr-3">🔒</span>
                  철저한 보안
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• CCTV 24시간 녹화</li>
                  <li>• 스마트 출입 통제 시스템</li>
                  <li>• 개인별 고유 출입증</li>
                  <li>• 화재 감지 및 소화 시설</li>
                  <li>• 정기 순회 점검</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center">
                  <span className="text-primary mr-3">🌡️</span>
                  최적의 환경
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• 항온항습 시설 (실내형)</li>
                  <li>• 습도 및 온도 자동 조절</li>
                  <li>• 청결한 보관 환경</li>
                  <li>• 방충/방습 처리</li>
                  <li>• 정기 청소 및 관리</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center">
                  <span className="text-primary mr-3">⏰</span>
                  24시간 이용
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• 무인 운영 시스템</li>
                  <li>• 원하는 시간에 자유 출입</li>
                  <li>• 야간 이용 가능</li>
                  <li>• 주말 및 공휴일 이용</li>
                  <li>• 시간 제약 없음</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-xl transition-all">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center">
                  <span className="text-primary mr-3">💰</span>
                  합리적 가격
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• 투명한 가격 정책</li>
                  <li>• 장기 계약 할인</li>
                  <li>• 추가 비용 없음</li>
                  <li>• 다양한 결제 방법</li>
                  <li>• 월 단위 계약 가능</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            자주 묻는 질문
          </h2>
          <div className="space-y-4 max-w-4xl mx-auto">
            <details className="bg-white p-6 rounded-lg shadow">
              <summary className="font-semibold text-lg cursor-pointer">
                최소 계약 기간은 어떻게 되나요?
              </summary>
              <p className="mt-4 text-gray-600">
                최소 1개월부터 계약 가능하며, 장기 계약 시 할인 혜택이 제공됩니다.
                3개월 이상 5%, 6개월 이상 10%, 12개월 이상 15% 할인됩니다.
              </p>
            </details>

            <details className="bg-white p-6 rounded-lg shadow">
              <summary className="font-semibold text-lg cursor-pointer">
                보관할 수 있는 물품이 제한되나요?
              </summary>
              <p className="mt-4 text-gray-600">
                위험물, 불법 물품, 부패 가능 식품, 생물 등은 보관이 불가합니다.
                일반 가정용품, 사무용품, 의류, 가구, 전자제품 등 대부분의 물품은 보관 가능합니다.
              </p>
            </details>

            <details className="bg-white p-6 rounded-lg shadow">
              <summary className="font-semibold text-lg cursor-pointer">
                계약 해지 및 환불은 어떻게 하나요?
              </summary>
              <p className="mt-4 text-gray-600">
                최소 7일 전 해지 신청이 필요하며, 사용하지 않은 기간에 대해서는
                일할 계산하여 환불해드립니다. 단, 위약금이 발생할 수 있습니다.
              </p>
            </details>

            <details className="bg-white p-6 rounded-lg shadow">
              <summary className="font-semibold text-lg cursor-pointer">
                보험은 어떻게 되나요?
              </summary>
              <p className="mt-4 text-gray-600">
                시설 자체는 화재 및 도난 보험에 가입되어 있으나, 보관 물품에 대한
                개별 보험은 고객님께서 별도로 가입하셔야 합니다.
              </p>
            </details>

            <details className="bg-white p-6 rounded-lg shadow">
              <summary className="font-semibold text-lg cursor-pointer">
                짐 운반 서비스가 있나요?
              </summary>
              <p className="mt-4 text-gray-600">
                기본적으로 고객님께서 직접 운반하시며, 필요시 제휴 업체를 소개해드립니다.
                실외형 창고는 차량 직접 접근이 가능하여 편리합니다.
              </p>
            </details>

            <details className="bg-white p-6 rounded-lg shadow">
              <summary className="font-semibold text-lg cursor-pointer">
                크기 변경이 가능한가요?
              </summary>
              <p className="mt-4 text-gray-600">
                계약 기간 중 더 큰 또는 작은 창고로 변경 가능합니다.
                가용 창고가 있는 경우 차액을 정산하여 즉시 변경 가능합니다.
              </p>
            </details>
          </div>
        </div>

        {/* Contact CTA */}
        <Card className="bg-primary text-primary-foreground border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              궁금한 점이 더 있으신가요?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              전화 또는 이메일로 언제든지 문의해주세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <a href="tel:1588-0000">
                  📞 1588-0000
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href="mailto:info@warehouse.com">
                  📧 이메일 문의
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
