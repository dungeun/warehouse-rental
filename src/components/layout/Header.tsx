'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

type SiteSettings = {
  siteName: string
  logoUrl: string | null
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { data: session } = useSession()
  const [settings, setSettings] = useState<SiteSettings>({
    siteName: '창고 임대 서비스',
    logoUrl: null,
  })

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/settings/public')
        if (response.ok) {
          const data = await response.json()
          setSettings({
            siteName: data.siteName,
            logoUrl: data.logoUrl,
          })
        }
      } catch (error) {
        console.error('Failed to fetch site settings:', error)
      }
    }

    fetchSettings()
  }, [])

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            {settings.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.siteName}
                className="h-12 object-contain"
              />
            ) : (
              <span className="text-2xl md:text-3xl font-bold text-primary hover:text-primary/80 transition">
                {settings.siteName}
              </span>
            )}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/storage-sizes" className="text-gray-800 hover:text-primary transition-colors font-medium">
              보관 사이즈
            </Link>
            <Link href="/reservation/availability" className="text-gray-800 hover:text-primary transition-colors font-medium">
              예약 현황
            </Link>
            <Link href="/about" className="text-gray-800 hover:text-primary transition-colors font-medium">
              이용 안내
            </Link>
            <Link href="/support" className="text-gray-800 hover:text-primary transition-colors font-medium">
              고객 지원
            </Link>
            <Link href="/company" className="text-gray-800 hover:text-primary transition-colors font-medium">
              회사 소개
            </Link>
            <Link href="/franchise" className="text-gray-800 hover:text-primary transition-colors font-medium">
              창업 문의
            </Link>
            <Link href="/reservation">
              <Button className="rounded-full h-11 px-6 font-semibold">예약 문의</Button>
            </Link>

            {session ? (
              <>
                <Link href="/my-reservations" className="text-gray-700 hover:text-primary transition font-medium">
                  내 예약
                </Link>
                {session.user.role === 'ADMIN' && (
                  <Link href="/admin" className="text-gray-700 hover:text-blue-600 transition">
                    관리자
                  </Link>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => signOut({ callbackUrl: '/' })}
                >
                  로그아웃
                </Button>
              </>
            ) : (
              <Link href="/auth/signin">
                <Button variant="outline" size="sm">
                  로그인
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="메뉴"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link
              href="/storage-sizes"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              보관 사이즈
            </Link>
            <Link
              href="/reservation/availability"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              예약 현황
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              이용 안내
            </Link>
            <Link
              href="/support"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              고객 지원
            </Link>
            <Link
              href="/company"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              회사 소개
            </Link>
            <Link
              href="/franchise"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              창업 문의
            </Link>
            <div className="px-4 pt-2">
              <Link href="/reservation" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full">예약 문의</Button>
              </Link>
            </div>

            {session ? (
              <>
                <Link
                  href="/my-reservations"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  내 예약
                </Link>
                {session.user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    관리자
                  </Link>
                )}
                <div className="px-4 pt-2">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setIsMenuOpen(false)
                      signOut({ callbackUrl: '/' })
                    }}
                  >
                    로그아웃
                  </Button>
                </div>
              </>
            ) : (
              <div className="px-4 pt-2">
                <Link href="/auth/signin" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    로그인
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}
