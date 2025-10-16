import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// PATCH - 단가표 수정
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: '권한이 없습니다' }, { status: 403 })
    }

    const { id } = await params
    const data = await request.json()

    const template = await prisma.priceTemplate.update({
      where: { id },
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
        displayOrder: data.displayOrder !== undefined ? parseInt(data.displayOrder) : undefined,
        isActive: data.isActive !== undefined ? data.isActive : undefined,
      },
    })

    return NextResponse.json(template)
  } catch (error) {
    console.error('Failed to update price template:', error)
    return NextResponse.json(
      { error: '단가표 수정에 실패했습니다' },
      { status: 500 }
    )
  }
}

// DELETE - 단가표 삭제 (비활성화)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: '권한이 없습니다' }, { status: 403 })
    }

    const { id } = await params

    // 실제로 삭제하지 않고 비활성화
    const template = await prisma.priceTemplate.update({
      where: { id },
      data: { isActive: false },
    })

    return NextResponse.json(template)
  } catch (error) {
    console.error('Failed to delete price template:', error)
    return NextResponse.json(
      { error: '단가표 삭제에 실패했습니다' },
      { status: 500 }
    )
  }
}
