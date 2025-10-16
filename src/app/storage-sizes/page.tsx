import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/ui/page-hero"
import Link from "next/link"

export default function StorageSizesPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="보관 사이즈 안내"
        title="다락방창고 보관 사이즈"
        subtitle="우체국 5호 박스를 기준으로 다양한 크기의 보관 공간을 제공합니다. 용도에 맞는 사이즈를 선택하세요"
      />

      {/* Indoor Storage Sizes */}
      <section id="indoor" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700">실내형</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              실내형 보관 사이즈
            </h2>
            <p className="text-lg text-muted-foreground">
              항온항습 시설이 갖춰진 깨끗한 실내 보관 공간
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* A20 - Half */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A20</Badge>
                  <span className="text-sm text-muted-foreground">하프형</span>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">0.4평</div>
                  <div className="text-sm text-muted-foreground mt-1">1.1 × 1.1 × 1.1m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 10~12개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>1m 이하의 소형 물품</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>박스 보관</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>대학생 짐보관, 취미용품</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A10 */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A10</Badge>
                  <Badge className="bg-green-100 text-green-700">인기</Badge>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">0.4평</div>
                  <div className="text-sm text-muted-foreground mt-1">1.1 × 1.1 × 2.2m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 24개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>자전거, 식탁(2인), 퀸 매트리스</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>소형냉장고(폭 90cm 이하)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>원룸 이삿짐, 스몰비즈니스 창고</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A07 */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A07</Badge>
                  <span className="text-sm text-muted-foreground"></span>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">0.55평</div>
                  <div className="text-sm text-muted-foreground mt-1">1.1 × 1.6 × 2.2m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 36개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>자전거, 식탁(4인), 킹 매트리스</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>냉장고(폭 90cm 이하)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>원룸 이삿짐, 비즈니스 창고</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A05 */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A05</Badge>
                  <Badge className="bg-green-100 text-green-700">추천</Badge>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">0.8평</div>
                  <div className="text-sm text-muted-foreground mt-1">1.1 × 2.2 × 2.2m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 60개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>가전제품, 킹 매트리스</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>냉장고(폭 90cm 이하)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>1톤 트럭 분량의 물건 보관</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A04 */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A04</Badge>
                  <span className="text-sm text-muted-foreground">대형</span>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">1.0평</div>
                  <div className="text-sm text-muted-foreground mt-1">1.5 × 2.4 × 2.3m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 70개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>가전제품, 대형 가구</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>냉장고(폭 90cm 이하)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>1톤 트럭 이상의 물건 보관</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Outdoor Storage Sizes */}
      <section id="outdoor" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-green-100 text-green-700">실외형</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              실외형 보관 사이즈
            </h2>
            <p className="text-lg text-muted-foreground">
              특허 디자인 컨테이너로 경제적인 대형 물품 보관
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* A10 Outdoor */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A10</Badge>
                  <Badge className="bg-green-100 text-green-700">인기</Badge>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">0.4평</div>
                  <div className="text-sm text-muted-foreground mt-1">1.1 × 1.1 × 2.3m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 24개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>자전거, 식탁(2인), 퀸 매트리스</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>소형냉장고(폭 90cm 이하)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>스몰비즈니스 창고</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A05 Outdoor */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A05</Badge>
                  <Badge className="bg-green-100 text-green-700">추천</Badge>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">0.8평</div>
                  <div className="text-sm text-muted-foreground mt-1">1.1 × 2.3 × 2.3m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 60개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>킹 매트리스, 가전제품</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>냉장고(폭 90cm 이하)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>1톤 트럭 분량의 물건 보관</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A03 */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A03</Badge>
                  <span className="text-sm text-muted-foreground">중형</span>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">1.3평</div>
                  <div className="text-sm text-muted-foreground mt-1">1.9 × 2.3 × 2.3m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 120개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>대형냉장고, 김치냉장고</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>옷장, 소파, 대형 가구</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>1톤 트럭 이상 분량</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A02 */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A02</Badge>
                  <span className="text-sm text-muted-foreground">대형</span>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">2.0평</div>
                  <div className="text-sm text-muted-foreground mt-1">3.0 × 2.3 × 2.3m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 150개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>대형 가구, 모든 가전제품</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>대형냉장고, 김치냉장고</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>2.5톤 트럭 한 대분 보관</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>

            {/* A01 */}
            <Card className="border-2 hover:border-primary/50 transition-all">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="text-lg px-3 py-1">A01</Badge>
                  <span className="text-sm text-muted-foreground">특대형</span>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary">4.1평</div>
                  <div className="text-sm text-muted-foreground mt-1">6.0 × 2.3 × 2.3m</div>
                </div>
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">우체국 5호: 300개</p>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>아파트 이삿짐</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>대형 비즈니스 창고</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>5톤 탑차 한 대분 보관</span>
                  </li>
                </ul>
                <Link href="/reservation">
                  <Button className="w-full">예약 문의</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            어떤 사이즈가 필요하신가요?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            보관할 물품의 양과 크기에 맞는 창고를 선택하세요
            <br />
            궁금한 점이 있으시면 언제든지 문의해 주세요
          </p>
          <Link href="/reservation">
            <Button size="lg" variant="secondary" className="text-lg">
              예약 문의하기
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
