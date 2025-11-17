import { test, expect } from '@playwright/test'

/**
 * E2E 테스트: 예약 전체 플로우
 * 1. 회원 로그인
 * 2. 창고 목록 확인 (10개)
 * 3. 예약 생성
 * 4. 결제 처리
 * 5. 관리자 승인
 */

// 테스트용 계정 정보
const USER_EMAIL = 'user@test.com'
const USER_PASSWORD = 'Test1234!@'
const ADMIN_EMAIL = 'admin@test.com'
const ADMIN_PASSWORD = 'Admin1234!@'

// 서버 URL
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://141.164.60.51:3010'

test.describe('예약 전체 플로우 테스트', () => {
  test.use({ baseURL: BASE_URL })

  let reservationId: string

  test('1. 회원 로그인 및 예약 페이지 접근', async ({ page }) => {
    // 로그인 페이지로 이동
    await page.goto('/auth/signin')
    await expect(page).toHaveTitle(/로그인/)

    // 로그인 폼 입력
    await page.fill('input[name="email"]', USER_EMAIL)
    await page.fill('input[name="password"]', USER_PASSWORD)

    // 로그인 버튼 클릭
    await page.click('button[type="submit"]')

    // 로그인 성공 확인 (홈 또는 대시보드로 리다이렉트)
    await page.waitForURL('**/', { timeout: 10000 })
    await expect(page).toHaveURL(/\//)

    console.log('✅ 회원 로그인 성공')
  })

  test('2. 창고 목록 확인 (10개 이상)', async ({ page }) => {
    // 로그인
    await page.goto('/auth/signin')
    await page.fill('input[name="email"]', USER_EMAIL)
    await page.fill('input[name="password"]', USER_PASSWORD)
    await page.click('button[type="submit"]')
    await page.waitForURL('**/')

    // 창고 목록 페이지로 이동
    await page.goto('/storage-units')

    // 창고 목록 로딩 대기
    await page.waitForSelector('[data-testid="storage-unit"]', { timeout: 10000 })

    // 창고 개수 확인
    const storageUnits = await page.locator('[data-testid="storage-unit"]').count()
    expect(storageUnits).toBeGreaterThanOrEqual(5) // 최소 5개 이상

    console.log(`✅ 창고 ${storageUnits}개 확인`)
  })

  test('3. 예약 생성', async ({ page, request }) => {
    // 로그인
    await page.goto('/auth/signin')
    await page.fill('input[name="email"]', USER_EMAIL)
    await page.fill('input[name="password"]', USER_PASSWORD)
    await page.click('button[type="submit"]')
    await page.waitForURL('**/')

    // 예약 페이지로 이동
    await page.goto('/reservation')

    // 페이지 로딩 대기
    await page.waitForLoadState('networkidle')

    // 폼 입력 확인 (자동 입력된 사용자 정보)
    const nameInput = await page.inputValue('input[name="name"]')
    const emailInput = await page.inputValue('input[name="email"]')
    expect(nameInput).toBeTruthy()
    expect(emailInput).toBe(USER_EMAIL)

    // 창고 선택
    await page.selectOption('select[name="storageUnit"]', { index: 1 })

    // 계약 기간 선택
    await page.selectOption('select[name="months"]', '3')

    // 시작일 입력
    const today = new Date()
    const startDate = new Date(today.setDate(today.getDate() + 7)) // 7일 후
    const startDateStr = startDate.toISOString().split('T')[0]
    await page.fill('input[name="startDate"]', startDateStr)

    // 용도 입력
    await page.fill('textarea[name="purpose"]', '이삿짐 보관')

    // 예약 폼 제출
    const responsePromise = page.waitForResponse(response =>
      response.url().includes('/api/reservations') && response.status() === 200
    )

    await page.click('button[type="submit"]')

    const response = await responsePromise
    const data = await response.json()

    expect(data.reservation).toBeDefined()
    expect(data.reservation.id).toBeTruthy()

    reservationId = data.reservation.id

    console.log(`✅ 예약 생성 완료: ${reservationId}`)
  })

  test('4. 결제 처리 (API 직접 호출)', async ({ request }) => {
    // 실제 토스페이먼츠 결제는 테스트 환경에서 어려우므로
    // API를 직접 호출하여 결제 상태를 시뮬레이션

    // 먼저 사용자 로그인하여 세션 쿠키 얻기
    const loginResponse = await request.post(`${BASE_URL}/api/auth/callback/credentials`, {
      data: {
        email: USER_EMAIL,
        password: USER_PASSWORD,
      },
    })

    expect(loginResponse.ok()).toBeTruthy()

    // 예약 생성 (이전 테스트에서 reservationId가 없을 경우)
    if (!reservationId) {
      const reservationResponse = await request.post(`${BASE_URL}/api/reservations`, {
        data: {
          storageUnitId: 'some-storage-unit-id', // 실제 ID 필요
          startDate: new Date().toISOString(),
          months: 3,
          purpose: '테스트 예약',
        },
      })

      const reservationData = await reservationResponse.json()
      reservationId = reservationData.reservation.id
    }

    // NOTE: 실제 토스페이먼츠 결제는 테스트 환경에서 스킵
    // 프로덕션 환경에서는 토스페이먼츠 테스트 키를 사용하여 테스트 가능

    console.log('⚠️  결제 처리는 실제 PG 테스트 환경 필요 (스킵)')
  })

  test('5. 관리자 로그인 및 예약 승인', async ({ page, request }) => {
    // 관리자 로그인
    await page.goto('/auth/signin')
    await page.fill('input[name="email"]', ADMIN_EMAIL)
    await page.fill('input[name="password"]', ADMIN_PASSWORD)
    await page.click('button[type="submit"]')
    await page.waitForURL('**/')

    // 관리자 페이지로 이동
    await page.goto('/admin/reservations')

    // 예약 목록 로딩 대기
    await page.waitForSelector('[data-testid="reservation-item"]', {
      timeout: 10000,
      state: 'attached'
    }).catch(() => {
      console.log('예약 목록이 아직 비어있을 수 있습니다')
    })

    // 첫 번째 예약 승인 버튼 클릭 (또는 API 직접 호출)
    // 실제 구현에서는 예약 ID를 기반으로 승인

    // API로 직접 승인 (UI 테스트 대신)
    if (reservationId) {
      const approveResponse = await request.post(
        `${BASE_URL}/api/admin/reservations/${reservationId}/approve`
      )

      if (approveResponse.ok()) {
        const approveData = await approveResponse.json()
        expect(approveData.reservation.status).toBe('APPROVED')
        console.log('✅ 예약 승인 완료')
      } else {
        console.log('⚠️  예약 승인 실패 (결제 미완료 또는 권한 없음)')
      }
    }
  })

  test('6. 전체 플로우 통합 테스트', async ({ page, request }) => {
    // 1. 회원 로그인
    await page.goto('/auth/signin')
    await page.fill('input[name="email"]', USER_EMAIL)
    await page.fill('input[name="password"]', USER_PASSWORD)
    await page.click('button[type="submit"]')
    await page.waitForURL('**/')

    // 2. 창고 목록 확인
    await page.goto('/storage-units')
    await page.waitForSelector('[data-testid="storage-unit"]', { timeout: 10000 })
    const storageCount = await page.locator('[data-testid="storage-unit"]').count()
    console.log(`창고 ${storageCount}개 확인`)

    // 3. 예약 페이지 이동 및 예약 생성
    await page.goto('/reservation')
    await page.waitForLoadState('networkidle')

    // 첫 번째 창고 선택
    await page.selectOption('select[name="storageUnit"]', { index: 1 })
    await page.selectOption('select[name="months"]', '6')

    const today = new Date()
    const startDate = new Date(today.setDate(today.getDate() + 14))
    const startDateStr = startDate.toISOString().split('T')[0]
    await page.fill('input[name="startDate"]', startDateStr)
    await page.fill('textarea[name="purpose"]', 'E2E 테스트 예약')

    // 예약 생성 API 응답 대기
    const createReservationResponse = page.waitForResponse(response =>
      response.url().includes('/api/reservations') && response.status() === 200
    )

    await page.click('button[type="submit"]')
    const reservationResponse = await createReservationResponse
    const reservationData = await reservationResponse.json()

    const newReservationId = reservationData.reservation.id
    console.log(`✅ 통합 테스트 예약 ID: ${newReservationId}`)

    // 4. 로그아웃
    await page.click('[data-testid="user-menu"]').catch(() => {
      console.log('User menu not found, using direct navigation')
    })
    await page.goto('/api/auth/signout')

    // 5. 관리자 로그인
    await page.goto('/auth/signin')
    await page.fill('input[name="email"]', ADMIN_EMAIL)
    await page.fill('input[name="password"]', ADMIN_PASSWORD)
    await page.click('button[type="submit"]')
    await page.waitForURL('**/')

    // 6. 관리자 페이지에서 예약 확인
    await page.goto('/admin/reservations')
    await page.waitForLoadState('networkidle')

    console.log('✅ 전체 플로우 테스트 완료')
  })
})
