import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET /api/admin/settings - 사이트 설정 조회
export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: '로그인이 필요합니다' },
        { status: 401 }
      )
    }

    // 관리자 권한 확인
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: '관리자 권한이 필요합니다' },
        { status: 403 }
      )
    }

    // 설정 조회 (없으면 기본값으로 생성)
    let settings = await prisma.siteSettings.findFirst()

    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: {
          siteName: '알파박스',
          siteDescription: '안전하고 편리한 창고 임대 서비스',
        },
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Settings fetch error:', error)
    return NextResponse.json(
      { error: '설정을 불러오는데 실패했습니다' },
      { status: 500 }
    )
  }
}

// PUT /api/admin/settings - 사이트 설정 수정
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: '로그인이 필요합니다' },
        { status: 401 }
      )
    }

    // 관리자 권한 확인
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: '관리자 권한이 필요합니다' },
        { status: 403 }
      )
    }

    const body = await request.json()

    // 기존 설정 조회
    let settings = await prisma.siteSettings.findFirst()

    if (!settings) {
      // 설정이 없으면 생성
      settings = await prisma.siteSettings.create({
        data: body,
      })
    } else {
      // 설정이 있으면 업데이트
      settings = await prisma.siteSettings.update({
        where: { id: settings.id },
        data: body,
      })
    }

    return NextResponse.json({
      message: '설정이 저장되었습니다',
      settings,
    })
  } catch (error) {
    console.error('Settings update error:', error)
    return NextResponse.json(
      { error: '설정 저장에 실패했습니다' },
      { status: 500 }
    )
  }
}
