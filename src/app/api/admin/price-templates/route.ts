import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// GET - 모든 단가표 조회
export async function GET() {
  try {
    const templates = await prisma.priceTemplate.findMany({
      where: {
        isActive: true,
      },
      orderBy: [
        { type: 'asc' },
        { displayOrder: 'asc' },
      ],
    })

    return NextResponse.json(templates)
  } catch (error) {
    console.error('Failed to fetch price templates:', error)
    return NextResponse.json(
      { error: '단가표 조회에 실패했습니다' },
      { status: 500 }
    )
  }
}

// POST - 새 단가표 생성
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: '권한이 없습니다' }, { status: 403 })
    }

    const data = await request.json()

    const template = await prisma.priceTemplate.create({
      data: {
        code: data.code,
        name: data.name,
        size: data.size,
        dimensions: data.dimensions,
        type: data.type,
        boxCapacity: parseInt(data.boxCapacity),
        recommendedPrice: parseInt(data.recommendedPrice),
        features: data.features,
        useCases: data.useCases,
        badge: data.badge || null,
        displayOrder: data.displayOrder || 0,
      },
    })

    return NextResponse.json(template)
  } catch (error) {
    console.error('Failed to create price template:', error)
    return NextResponse.json(
      { error: '단가표 생성에 실패했습니다' },
      { status: 500 }
    )
  }
}
