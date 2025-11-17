import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: '로그인이 필요합니다' },
        { status: 401 }
      )
    }

    const { paymentKey, orderId, amount } = await request.json()

    if (!paymentKey || !orderId || !amount) {
      return NextResponse.json(
        { error: '필수 결제 정보가 누락되었습니다' },
        { status: 400 }
      )
    }

    // 토스 시크릿 키 가져오기
    const settings = await prisma.siteSettings.findFirst()
    if (!settings?.tossSecretKey) {
      return NextResponse.json(
        { error: '결제 시스템 설정이 필요합니다' },
        { status: 500 }
      )
    }

    // 토스페이먼츠 결제 승인 API 호출
    const tossSecretKey = settings.tossSecretKey
    const encodedKey = Buffer.from(`${tossSecretKey}:`).toString('base64')

    const tossResponse = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${encodedKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        paymentKey,
        orderId,
        amount,
      }),
    })

    if (!tossResponse.ok) {
      const errorData = await tossResponse.json()
      console.error('Toss payment confirmation failed:', errorData)
      return NextResponse.json(
        { error: errorData.message || '결제 승인에 실패했습니다' },
        { status: tossResponse.status }
      )
    }

    const paymentData = await tossResponse.json()

    // 예약 정보 업데이트
    const reservation = await prisma.reservation.update({
      where: { id: orderId },
      data: {
        status: 'CONFIRMED',
        isPaid: true,
        paymentMethod: paymentData.method,
        paymentDate: new Date(),
      },
    })

    return NextResponse.json({
      success: true,
      reservation,
      payment: paymentData,
    })
  } catch (error) {
    console.error('Payment confirmation error:', error)
    return NextResponse.json(
      { error: '결제 확인 중 오류가 발생했습니다' },
      { status: 500 }
    )
  }
}
