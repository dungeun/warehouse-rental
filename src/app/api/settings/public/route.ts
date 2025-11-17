import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// 공개 설정 API - 인증 불필요, 공개 가능한 정보만 반환
export async function GET() {
  try {
    const settings = await prisma.siteSettings.findFirst()

    // 공개 가능한 정보만 반환 (시크릿 키는 절대 반환하지 않음)
    return NextResponse.json({
      siteName: settings?.siteName || '창고 임대 서비스',
      siteDescription: settings?.siteDescription || null,
      logoUrl: settings?.logoUrl || null,
      contactEmail: settings?.contactEmail || null,
      contactPhone: settings?.contactPhone || null,
      address: settings?.address || null,
      businessHours: settings?.businessHours || null,
      facebookUrl: settings?.facebookUrl || null,
      instagramUrl: settings?.instagramUrl || null,
      kakaoTalkUrl: settings?.kakaoTalkUrl || null,
      tossClientKey: settings?.tossClientKey || null,
    })
  } catch (error) {
    console.error('Public settings fetch error:', error)
    return NextResponse.json(
      {
        siteName: '창고 임대 서비스',
        siteDescription: null,
        logoUrl: null,
        contactEmail: null,
        contactPhone: null,
        address: null,
        businessHours: null,
        facebookUrl: null,
        instagramUrl: null,
        kakaoTalkUrl: null,
        tossClientKey: null,
      },
      { status: 200 } // 에러여도 200 반환하여 앱이 계속 작동하도록
    )
  }
}
