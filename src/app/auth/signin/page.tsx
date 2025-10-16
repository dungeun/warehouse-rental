'use client'

import { signIn } from 'next-auth/react'
import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

function SignInForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') || '/admin'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError(result.error)
      } else {
        router.push(callbackUrl)
        router.refresh()
      }
    } catch {
      setError('로그인 중 오류가 발생했습니다')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSocialLogin = (provider: 'kakao' | 'naver') => {
    signIn(provider, { callbackUrl })
  }

  const handleTestLogin = async (role: 'admin' | 'user') => {
    setIsLoading(true)
    setError('')

    const testAccounts = {
      admin: { email: 'admin@test.com', password: 'admin123' },
      user: { email: 'user@test.com', password: 'user123' }
    }

    const account = testAccounts[role]

    try {
      const result = await signIn('credentials', {
        email: account.email,
        password: account.password,
        redirect: false,
      })

      if (result?.error) {
        setError(result.error)
      } else {
        router.push(callbackUrl)
        router.refresh()
      }
    } catch {
      setError('로그인 중 오류가 발생했습니다')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">로그인</CardTitle>
          <CardDescription>
            다락방창고에 오신 것을 환영합니다
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* 테스트 계정 안내 */}
            <Card className="bg-muted/50 border-primary/20">
              <CardContent className="p-4">
                <p className="text-sm font-semibold mb-3 text-center">🔑 테스트 계정으로 로그인</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleTestLogin('admin')}
                    disabled={isLoading}
                    className="w-full"
                  >
                    👨‍💼 관리자
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleTestLogin('user')}
                    disabled={isLoading}
                    className="w-full"
                  >
                    👤 일반회원
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  클릭 한 번으로 바로 로그인됩니다
                </p>
              </CardContent>
            </Card>
            {/* 소셜 로그인 버튼 */}
            <div className="space-y-2">
              <Button
                type="button"
                variant="outline"
                className="w-full bg-[#FEE500] hover:bg-[#FEE500]/90 text-black border-0"
                onClick={() => handleSocialLogin('kakao')}
              >
                <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3C6.477 3 2 6.477 2 10.5c0 2.442 1.443 4.615 3.686 6.143-.21.777-.783 2.885-.891 3.348-.137.584.213.577.426.418.168-.125 2.755-1.898 3.626-2.488.701.097 1.426.148 2.153.148 5.523 0 10-3.477 10-7.569S17.523 3 12 3z" />
                </svg>
                카카오 로그인
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full bg-[#03C75A] hover:bg-[#03C75A]/90 text-white border-0"
                onClick={() => handleSocialLogin('naver')}
              >
                <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.273 12.845L7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845z" />
                </svg>
                네이버 로그인
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  또는
                </span>
              </div>
            </div>

            {/* 이메일 로그인 폼 */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">비밀번호</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? '로그인 중...' : '로그인'}
              </Button>
            </form>

            {/* 회원가입 링크 */}
            <div className="text-center text-sm">
              <span className="text-muted-foreground">계정이 없으신가요? </span>
              <Link href="/auth/signup" className="text-primary hover:underline">
                회원가입
              </Link>
            </div>

            {/* 홈으로 돌아가기 */}
            <div className="text-center">
              <Link href="/" className="text-sm text-muted-foreground hover:underline">
                홈으로 돌아가기
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">로딩중...</div>}>
      <SignInForm />
    </Suspense>
  )
}
