'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { data: session } = useSession()

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-primary">다락방창고</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/storage-sizes" className="text-gray-700 hover:text-primary transition font-medium">
              보관 사이즈
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-primary transition font-medium">
              이용 안내
            </Link>
            <Link href="/support" className="text-gray-700 hover:text-primary transition font-medium">
              고객 지원
            </Link>
            <Link href="/company" className="text-gray-700 hover:text-primary transition font-medium">
              회사 소개
            </Link>
            <Link href="/franchise" className="text-gray-700 hover:text-primary transition font-medium">
              창업 문의
            </Link>
            <Link href="/reservation">
              <Button>예약 문의</Button>
            </Link>

            {session ? (
              <>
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
