import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">사이트 설정</h1>
        <p className="text-muted-foreground mt-2">
          사이트 전반적인 설정을 관리하세요
        </p>
      </div>

      <div className="grid gap-6">
        {/* 기본 정보 */}
        <Card>
          <CardHeader>
            <CardTitle>기본 정보</CardTitle>
            <CardDescription>
              사이트 이름, 설명 등 기본적인 정보를 설정합니다
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="siteName">사이트 이름</Label>
              <Input
                id="siteName"
                defaultValue="다락방창고"
                placeholder="사이트 이름을 입력하세요"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="siteDescription">사이트 설명</Label>
              <Input
                id="siteDescription"
                defaultValue="안전하고 편리한 보관 공간"
                placeholder="사이트 설명을 입력하세요"
              />
            </div>
            <Button>저장</Button>
          </CardContent>
        </Card>

        {/* 연락처 정보 */}
        <Card>
          <CardHeader>
            <CardTitle>연락처 정보</CardTitle>
            <CardDescription>
              고객 문의를 위한 연락처 정보를 설정합니다
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contactEmail">이메일</Label>
              <Input
                id="contactEmail"
                type="email"
                defaultValue="info@warehouse.com"
                placeholder="이메일 주소를 입력하세요"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone">전화번호</Label>
              <Input
                id="contactPhone"
                type="tel"
                defaultValue="1588-0000"
                placeholder="전화번호를 입력하세요"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">주소</Label>
              <Input
                id="address"
                defaultValue="서울특별시 강남구 테헤란로 123"
                placeholder="주소를 입력하세요"
              />
            </div>
            <Button>저장</Button>
          </CardContent>
        </Card>

        {/* 운영 시간 */}
        <Card>
          <CardHeader>
            <CardTitle>운영 시간</CardTitle>
            <CardDescription>
              시설 이용 가능 시간을 설정합니다
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="businessHours">운영 시간</Label>
              <Input
                id="businessHours"
                defaultValue="24시간 무인 운영"
                placeholder="운영 시간을 입력하세요"
              />
            </div>
            <Button>저장</Button>
          </CardContent>
        </Card>

        {/* SNS 링크 */}
        <Card>
          <CardHeader>
            <CardTitle>SNS 링크</CardTitle>
            <CardDescription>
              소셜 미디어 링크를 설정합니다
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="facebook">페이스북</Label>
              <Input
                id="facebook"
                type="url"
                placeholder="https://facebook.com/..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="instagram">인스타그램</Label>
              <Input
                id="instagram"
                type="url"
                placeholder="https://instagram.com/..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kakao">카카오톡</Label>
              <Input
                id="kakao"
                type="url"
                placeholder="https://pf.kakao.com/..."
              />
            </div>
            <Button>저장</Button>
          </CardContent>
        </Card>

        {/* 약관 및 정책 */}
        <Card>
          <CardHeader>
            <CardTitle>약관 및 정책</CardTitle>
            <CardDescription>
              이용약관 및 개인정보처리방침을 관리합니다
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Button variant="outline">이용약관 편집</Button>
              <Button variant="outline">개인정보처리방침 편집</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
