import { PageHero } from '@/components/ui/page-hero'

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="개인정보"
        title="개인정보처리방침"
        subtitle="다락방창고는 고객님의 개인정보를 소중히 보호합니다"
      />

      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="prose prose-lg max-w-none">

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제1조 (개인정보의 처리 목적)</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                다락방창고(이하 "회사")는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 개인정보 보호법에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
              </p>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>서비스 제공 계약의 이행 및 서비스 제공에 따른 요금정산</li>
                <li>회원 가입의사 확인, 회원제 서비스 제공에 따른 본인 식별·인증</li>
                <li>민원사무 처리</li>
                <li>서비스 개선 및 신규 서비스 개발</li>
                <li>법령 및 이용약관을 위반하는 회원에 대한 이용 제한 조치</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제2조 (처리하는 개인정보의 항목)</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                회사는 다음의 개인정보 항목을 처리하고 있습니다:
              </p>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">1. 필수항목</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>성명, 생년월일, 성별</li>
                  <li>휴대전화번호, 이메일 주소</li>
                  <li>주소</li>
                  <li>결제 정보 (신용카드 정보, 계좌번호 등)</li>
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">2. 선택항목</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>사업자등록번호 (사업자 회원의 경우)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">3. 자동 수집 정보</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>서비스 이용기록, 접속 로그, 쿠키</li>
                  <li>CCTV 영상 (시설 보안 및 안전 관리 목적)</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제3조 (개인정보의 처리 및 보유 기간)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.</li>
                <li>각각의 개인정보 처리 및 보유 기간은 다음과 같습니다:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                    <li>서비스 이용계약: 계약 종료 후 5년 (전자상거래법)</li>
                    <li>소비자 불만 또는 분쟁처리 기록: 3년</li>
                    <li>신용정보의 수집/처리 및 이용 등에 관한 기록: 3년</li>
                    <li>CCTV 영상: 30일</li>
                  </ul>
                </li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제4조 (개인정보의 제3자 제공)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>회사는 원칙적으로 이용자의 개인정보를 제1조에서 명시한 범위 내에서만 처리하며, 이용자의 사전 동의 없이는 본래의 범위를 초과하여 처리하거나 제3자에게 제공하지 않습니다.</li>
                <li>다만, 다음의 경우에는 예외로 합니다:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                    <li>이용자가 사전에 동의한 경우</li>
                    <li>법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</li>
                  </ul>
                </li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제5조 (개인정보처리의 위탁)</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                회사는 원활한 서비스 제공을 위하여 다음과 같이 개인정보 처리업무를 위탁하고 있습니다:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="text-left py-3 px-4">위탁받는 자</th>
                      <th className="text-left py-3 px-4">위탁하는 업무의 내용</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-4">결제대행사</td>
                      <td className="py-3 px-4">요금 결제 및 정산</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-4">SMS 발송업체</td>
                      <td className="py-3 px-4">서비스 이용 관련 안내 발송</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제6조 (정보주체의 권리·의무 및 행사방법)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>정보주체는 회사에 대해 언제든지 다음 각 호의 개인정보 보호 관련 권리를 행사할 수 있습니다:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                    <li>개인정보 열람 요구</li>
                    <li>오류 등이 있을 경우 정정 요구</li>
                    <li>삭제 요구</li>
                    <li>처리정지 요구</li>
                  </ul>
                </li>
                <li>제1항에 따른 권리 행사는 서면, 전화, 전자우편 등을 통하여 하실 수 있으며, 회사는 이에 대해 지체 없이 조치하겠습니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제7조 (개인정보의 파기)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체없이 해당 개인정보를 파기합니다.</li>
                <li>개인정보 파기의 절차 및 방법은 다음과 같습니다:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                    <li>파기절차: 불필요하게 된 개인정보는 내부 방침 및 관련 법령에 따라 파기합니다.</li>
                    <li>파기방법: 전자적 파일 형태의 정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 삭제하고, 종이에 출력된 개인정보는 분쇄기로 분쇄하거나 소각합니다.</li>
                  </ul>
                </li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제8조 (개인정보의 안전성 확보조치)</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고 있습니다:
              </p>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>관리적 조치: 내부관리계획 수립·시행, 정기적 직원 교육 등</li>
                <li>기술적 조치: 개인정보처리시스템 등의 접근권한 관리, 접근통제시스템 설치, 고유식별정보 등의 암호화, 보안프로그램 설치</li>
                <li>물리적 조치: 전산실, 자료보관실 등의 접근통제</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제9조 (개인정보 자동 수집 장치의 설치·운영 및 거부에 관한 사항)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>회사는 이용자에게 개별적인 맞춤서비스를 제공하기 위해 이용정보를 저장하고 수시로 불러오는 '쿠키(cookie)'를 사용합니다.</li>
                <li>쿠키는 웹사이트를 운영하는데 이용되는 서버(http)가 이용자의 컴퓨터 브라우저에게 보내는 소량의 정보이며 이용자의 PC 컴퓨터내의 하드디스크에 저장되기도 합니다.</li>
                <li>이용자는 쿠키 설치에 대한 선택권을 가지고 있습니다. 웹브라우저에서 옵션을 설정함으로써 모든 쿠키를 허용하거나, 쿠키가 저장될 때마다 확인을 거치거나, 아니면 모든 쿠키의 저장을 거부할 수도 있습니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제10조 (개인정보 보호책임자)</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
              </p>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">개인정보 보호책임자</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>성명:</strong> 사대성</li>
                  <li><strong>연락처:</strong> 010-5415-2627</li>
                  <li><strong>이메일:</strong> sasa1447@naver.com</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제11조 (권익침해 구제방법)</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                정보주체는 개인정보침해로 인한 구제를 받기 위하여 개인정보분쟁조정위원회, 한국인터넷진흥원 개인정보침해신고센터 등에 분쟁해결이나 상담 등을 신청할 수 있습니다.
              </p>
              <ul className="space-y-3 text-gray-700">
                <li>개인정보분쟁조정위원회: (국번없이) 1833-6972 (www.kopico.go.kr)</li>
                <li>개인정보침해신고센터: (국번없이) 118 (privacy.kisa.or.kr)</li>
                <li>대검찰청: (국번없이) 1301 (www.spo.go.kr)</li>
                <li>경찰청: (국번없이) 182 (ecrm.cyber.go.kr)</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제12조 (개인정보 처리방침 변경)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>이 개인정보처리방침은 시행일로부터 적용되며, 법령 및 방침에 따른 변경내용의 추가, 삭제 및 정정이 있는 경우에는 변경사항의 시행 7일 전부터 공지사항을 통하여 고지할 것입니다.</li>
              </ol>
            </section>

            <div className="mt-16 pt-8 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                <strong>시행일:</strong> 본 방침은 2024년 1월 1일부터 시행됩니다.
              </p>
              <p className="text-gray-600 text-sm mt-2">
                <strong>문의:</strong> 010-5415-2627 / sasa1447@naver.com
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
