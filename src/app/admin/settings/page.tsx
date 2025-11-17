'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

type SiteSettings = {
  id?: string
  siteName?: string
  siteDescription?: string
  logoUrl?: string
  contactEmail?: string
  contactPhone?: string
  address?: string
  businessHours?: string
  seoTitle?: string
  seoDescription?: string
  seoKeywords?: string
  tossClientKey?: string
  tossSecretKey?: string
  facebookUrl?: string
  instagramUrl?: string
  kakaoTalkUrl?: string
}

export default function AdminSettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState<SiteSettings>({})

  // 설정 불러오기
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/admin/settings')
        if (response.ok) {
          const data = await response.json()
          setSettings(data)
        }
      } catch (error) {
        console.error('설정 로딩 실패:', error)
        toast({
          title: '오류',
          description: '설정을 불러오는데 실패했습니다',
          variant: 'destructive',
        })
      } finally {
        setLoading(false)
      }
    }

    fetchSettings()
  }, [toast])

  // 설정 저장
  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      })

      if (response.ok) {
        toast({
          title: '성공',
          description: '설정이 저장되었습니다',
        })
      } else {
        throw new Error('설정 저장 실패')
      }
    } catch (error) {
      console.error('설정 저장 실패:', error)
      toast({
        title: '오류',
        description: '설정 저장에 실패했습니다',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }

  // 입력 필드 변경
  const handleChange = (field: keyof SiteSettings, value: string) => {
    setSettings((prev) => ({ ...prev, [field]: value }))
  }

  if (loading) {
    return <div className="p-6">로딩 중...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">사이트 설정</h1>
          <p className="text-muted-foreground">
            사이트 전반에 대한 설정을 관리합니다
          </p>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? '저장 중...' : '설정 저장'}
        </Button>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList>
          <TabsTrigger value="general">일반 설정</TabsTrigger>
          <TabsTrigger value="payment">결제 설정</TabsTrigger>
          <TabsTrigger value="seo">SEO 설정</TabsTrigger>
          <TabsTrigger value="footer">푸터 정보</TabsTrigger>
        </TabsList>

        {/* 일반 설정 */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>기본 정보</CardTitle>
              <CardDescription>사이트 이름, 설명 등 기본적인 정보를 설정합니다</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="siteName">사이트 이름</Label>
                <Input
                  id="siteName"
                  value={settings.siteName || ''}
                  onChange={(e) => handleChange('siteName', e.target.value)}
                  placeholder="알파박스"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="siteDescription">사이트 설명</Label>
                <Textarea
                  id="siteDescription"
                  value={settings.siteDescription || ''}
                  onChange={(e) => handleChange('siteDescription', e.target.value)}
                  placeholder="안전하고 편리한 창고 임대 서비스"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="logoUrl">로고 이미지 URL</Label>
                <Input
                  id="logoUrl"
                  type="url"
                  value={settings.logoUrl || ''}
                  onChange={(e) => handleChange('logoUrl', e.target.value)}
                  placeholder="https://example.com/logo.png"
                />
                <p className="text-xs text-muted-foreground">
                  로고 이미지 URL을 입력하세요 (권장 크기: 200x50px)
                </p>
                {settings.logoUrl && (
                  <div className="mt-2 p-4 bg-gray-50 rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">미리보기:</p>
                    <img
                      src={settings.logoUrl}
                      alt="로고 미리보기"
                      className="h-12 object-contain"
                      onError={(e) => {
                        e.currentTarget.src = ''
                        e.currentTarget.alt = '이미지를 불러올 수 없습니다'
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="businessHours">운영 시간</Label>
                <Input
                  id="businessHours"
                  value={settings.businessHours || ''}
                  onChange={(e) => handleChange('businessHours', e.target.value)}
                  placeholder="24시간 무인 운영"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>SNS 링크</CardTitle>
              <CardDescription>소셜 미디어 링크를 설정합니다</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="facebookUrl">페이스북 URL</Label>
                <Input
                  id="facebookUrl"
                  type="url"
                  value={settings.facebookUrl || ''}
                  onChange={(e) => handleChange('facebookUrl', e.target.value)}
                  placeholder="https://facebook.com/yourpage"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instagramUrl">인스타그램 URL</Label>
                <Input
                  id="instagramUrl"
                  type="url"
                  value={settings.instagramUrl || ''}
                  onChange={(e) => handleChange('instagramUrl', e.target.value)}
                  placeholder="https://instagram.com/yourpage"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="kakaoTalkUrl">카카오톡 URL</Label>
                <Input
                  id="kakaoTalkUrl"
                  type="url"
                  value={settings.kakaoTalkUrl || ''}
                  onChange={(e) => handleChange('kakaoTalkUrl', e.target.value)}
                  placeholder="https://pf.kakao.com/yourpage"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 결제 설정 */}
        <TabsContent value="payment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>토스페이먼츠 API 설정</CardTitle>
              <CardDescription>
                토스페이먼츠 개발자 센터에서 발급받은 키를 입력하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tossClientKey">클라이언트 키 (Client Key)</Label>
                <Input
                  id="tossClientKey"
                  value={settings.tossClientKey || ''}
                  onChange={(e) => handleChange('tossClientKey', e.target.value)}
                  placeholder="test_ck_..."
                  type="password"
                />
                <p className="text-xs text-muted-foreground">
                  결제 위젯 초기화에 사용되는 공개 키입니다
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tossSecretKey">시크릿 키 (Secret Key)</Label>
                <Input
                  id="tossSecretKey"
                  value={settings.tossSecretKey || ''}
                  onChange={(e) => handleChange('tossSecretKey', e.target.value)}
                  placeholder="test_sk_..."
                  type="password"
                />
                <p className="text-xs text-muted-foreground">
                  결제 승인 API 호출에 사용되는 비밀 키입니다. 절대 외부에 노출하지 마세요.
                </p>
              </div>

              <div className="mt-4 rounded-lg bg-muted p-4">
                <h3 className="font-medium mb-2">⚠️ 보안 안내</h3>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• 시크릿 키는 서버에서만 사용되며, 클라이언트에 노출되지 않습니다</li>
                  <li>• 테스트 환경에서는 test_ 접두사가 붙은 키를 사용하세요</li>
                  <li>• 프로덕션 배포 시 실제 키로 교체해야 합니다</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SEO 설정 */}
        <TabsContent value="seo" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>검색 엔진 최적화 (SEO)</CardTitle>
              <CardDescription>검색 결과에 표시될 정보를 설정합니다</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="seoTitle">SEO 제목</Label>
                <Input
                  id="seoTitle"
                  value={settings.seoTitle || ''}
                  onChange={(e) => handleChange('seoTitle', e.target.value)}
                  placeholder="알파박스 - 안전하고 편리한 창고 임대 서비스"
                  maxLength={60}
                />
                <p className="text-xs text-muted-foreground">
                  검색 결과 제목 (권장: 50-60자)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="seoDescription">SEO 설명</Label>
                <Textarea
                  id="seoDescription"
                  value={settings.seoDescription || ''}
                  onChange={(e) => handleChange('seoDescription', e.target.value)}
                  placeholder="24시간 무인 운영, 실내/실외 창고 임대, 개인 및 기업 고객을 위한 셀프스토리지 서비스"
                  maxLength={160}
                  rows={3}
                />
                <p className="text-xs text-muted-foreground">
                  검색 결과 설명 (권장: 120-160자)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="seoKeywords">SEO 키워드</Label>
                <Input
                  id="seoKeywords"
                  value={settings.seoKeywords || ''}
                  onChange={(e) => handleChange('seoKeywords', e.target.value)}
                  placeholder="창고임대, 셀프스토리지, 보관함, 이삿짐보관"
                />
                <p className="text-xs text-muted-foreground">
                  쉼표(,)로 구분된 키워드 목록
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 푸터 정보 */}
        <TabsContent value="footer" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>연락처 정보</CardTitle>
              <CardDescription>푸터에 표시될 연락처 정보를 설정합니다</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contactEmail">이메일</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={settings.contactEmail || ''}
                  onChange={(e) => handleChange('contactEmail', e.target.value)}
                  placeholder="info@alphabox.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactPhone">전화번호</Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  value={settings.contactPhone || ''}
                  onChange={(e) => handleChange('contactPhone', e.target.value)}
                  placeholder="1234-5678"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">주소</Label>
                <Textarea
                  id="address"
                  value={settings.address || ''}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="서울특별시 강남구 테헤란로 123"
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
