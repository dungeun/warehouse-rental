import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET /api/storage-units - 창고 목록 조회
export async function GET() {
  try {
    const storageUnits = await prisma.storageUnit.findMany({
      where: {
        isAvailable: true,
      },
      orderBy: {
        pricePerMonth: 'asc',
      },
    })

    return NextResponse.json(storageUnits)
  } catch (error) {
    console.error('Storage units fetch error:', error)
    return NextResponse.json(
      { error: '창고 목록을 불러오는데 실패했습니다' },
      { status: 500 }
    )
  }
}
