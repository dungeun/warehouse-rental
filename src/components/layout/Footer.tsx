import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">다락방창고</h3>
            <p className="text-sm mb-4">
              안전하고 편리한 창고 임대 서비스
            </p>
            <p className="text-sm">
              24시간 무인 운영 시스템으로<br />
              언제든지 이용 가능합니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">바로가기</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/storage-units" className="hover:text-white transition">
                  지점/요금
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  이용안내
                </Link>
              </li>
              <li>
                <Link href="/company" className="hover:text-white transition">
                  회사소개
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
            <h3 className="text-white text-lg font-bold mb-4">고객센터</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="block">전화: 1588-0000</span>
              </li>
              <li>
                <span className="block">이메일: info@warehouse.com</span>
              </li>
              <li>
                <span className="block">운영시간: 24시간 무인 운영</span>
              </li>
              <li>
                <span className="block">문의: 평일 09:00-18:00</span>
              </li>
            </ul>
          </div>

          {/* Business Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">사업자정보</h3>
            <ul className="space-y-2 text-sm">
              <li>상호: 다락방창고</li>
              <li>대표: 홍길동</li>
              <li>사업자번호: 000-00-00000</li>
              <li>주소: 서울특별시 강남구</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; 2024 다락방창고. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/terms" className="hover:text-white transition">
              이용약관
            </Link>
            <Link href="/privacy" className="hover:text-white transition">
              개인정보처리방침
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
