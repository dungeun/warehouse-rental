import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

// 예약 승인
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id: reservationId } = await params

    // 예약 존재 여부 확인
    const reservation = await prisma.reservation.findUnique({
      where: { id: reservationId },
    })

    if (!reservation) {
      return NextResponse.json(
        { error: '예약을 찾을 수 없습니다' },
        { status: 404 }
      )
    }

    // 예약 승인
    const updatedReservation = await prisma.reservation.update({
      where: { id: reservationId },
      data: {
        status: 'APPROVED',
      },
    })

    return NextResponse.json({
      success: true,
      reservation: updatedReservation,
    })
  } catch (error) {
    console.error('Reservation approval error:', error)
    return NextResponse.json(
      { error: '예약 승인에 실패했습니다' },
      { status: 500 }
    )
  }
}

// 예약 취소
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id: reservationId } = await params

    // 예약 존재 여부 확인
    const reservation = await prisma.reservation.findUnique({
      where: { id: reservationId },
    })

    if (!reservation) {
      return NextResponse.json(
        { error: '예약을 찾을 수 없습니다' },
        { status: 404 }
      )
    }

    // 예약 취소
    const updatedReservation = await prisma.reservation.update({
      where: { id: reservationId },
      data: {
        status: 'CANCELLED',
      },
    })

    return NextResponse.json({
      success: true,
      reservation: updatedReservation,
    })
  } catch (error) {
    console.error('Reservation cancellation error:', error)
    return NextResponse.json(
      { error: '예약 취소에 실패했습니다' },
      { status: 500 }
    )
  }
}
