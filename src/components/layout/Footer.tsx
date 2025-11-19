'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

type PublicSettings = {
  siteName: string
  siteDescription: string | null
  logoUrl: string | null
  contactEmail: string | null
  contactPhone: string | null
  address: string | null
  businessHours: string | null
  facebookUrl: string | null
  instagramUrl: string | null
  kakaoTalkUrl: string | null
}

export default function Footer() {
  const [settings, setSettings] = useState<PublicSettings>({
    siteName: '다락방창고',
    siteDescription: null,
    logoUrl: null,
    contactEmail: null,
    contactPhone: null,
    address: null,
    businessHours: null,
    facebookUrl: null,
    instagramUrl: null,
    kakaoTalkUrl: null,
  })

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/settings/public')
        if (response.ok) {
          const data = await response.json()
          // 사이트명만 덮어쓰지 않고 나머지만 업데이트
          setSettings(prev => ({
            ...prev,
            ...data,
            siteName: '다락방창고', // 항상 다락방창고로 유지
          }))
        }
      } catch (error) {
        console.error('Failed to fetch site settings:', error)
      }
    }

    fetchSettings()
  }, [])

  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-6">
              {settings.siteName}
            </h3>
            <p className="text-sm mb-4 leading-relaxed">
              {settings.siteDescription || '안전하고 편리한 창고 임대 서비스'}
            </p>
            <p className="text-sm leading-relaxed">
              {settings.businessHours || '24시간 무인 운영 시스템으로'}<br />
              언제든지 이용 가능합니다.
            </p>

            {/* SNS Links */}
            {(settings.facebookUrl || settings.instagramUrl || settings.kakaoTalkUrl) && (
              <div className="flex gap-3 mt-4">
                {settings.facebookUrl && (
                  <a
                    href={settings.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="Facebook"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                )}
                {settings.instagramUrl && (
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="Instagram"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </a>
                )}
                {settings.kakaoTalkUrl && (
                  <a
                    href={settings.kakaoTalkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                    aria-label="KakaoTalk"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 0 1-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3zm5.907 8.06l1.47-1.424a.472.472 0 0 0-.656-.678l-1.928 1.866V9.282a.472.472 0 0 0-.944 0v2.557a.471.471 0 0 0 0 .222V13.5a.472.472 0 0 0 .944 0v-1.363l.427-.413 1.428 2.033a.472.472 0 1 0 .773-.543l-1.514-2.155zm-2.958 1.924h-1.46V9.297a.472.472 0 0 0-.943 0v4.159c0 .26.21.472.471.472h1.932a.472.472 0 1 0 0-.944zm-5.857-1.092l.696-1.707.638 1.707H9.092zm2.523.488l.002-.016a.469.469 0 0 0-.127-.32l-1.046-2.8a.69.69 0 0 0-.627-.474.696.696 0 0 0-.653.447l-1.661 4.075a.472.472 0 0 0 .874.357l.33-.813h2.07l.299.8a.472.472 0 1 0 .884-.33l-.345-.926zM8.293 9.302a.472.472 0 0 0-.471-.472H4.577a.472.472 0 1 0 0 .944h1.16v3.736a.472.472 0 0 0 .944 0V9.774h1.14a.472.472 0 0 0 .472-.472z"/>
                    </svg>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">바로가기</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/storage-sizes" className="hover:text-white transition">
                  보관 사이즈
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  이용안내
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition">
                  고객지원
                </Link>
              </li>
              <li>
                <Link href="/reservation" className="hover:text-white transition">
                  예약하기
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">고객센터</h3>
            <ul className="space-y-3 text-sm">
              {settings.contactPhone && (
                <li>
                  <span className="block">전화: {settings.contactPhone}</span>
                </li>
              )}
              {settings.contactEmail && (
                <li>
                  <span className="block">이메일: {settings.contactEmail}</span>
                </li>
              )}
              {settings.businessHours && (
                <li>
                  <span className="block">운영시간: {settings.businessHours}</span>
                </li>
              )}
              <li>
                <span className="block">문의: 평일 09:00-18:00</span>
              </li>
            </ul>
          </div>

          {/* Business Info */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">사업자정보</h3>
            <ul className="space-y-3 text-sm">
              <li>상호: 다락방창고</li>
              <li>대표자: 사대성</li>
              <li>이메일: sasa1447@naver.com</li>
              <li>연락처: 010-5415-2627</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="text-gray-500">&copy; 2024 {settings.siteName}. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <Link href="/terms" className="hover:text-white transition-colors">
              이용약관
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              개인정보처리방침
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
