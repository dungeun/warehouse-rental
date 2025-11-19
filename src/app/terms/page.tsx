import { PageHero } from '@/components/ui/page-hero'

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        badge="약관"
        title="이용약관"
        subtitle="다락방창고 서비스 이용약관을 안내해드립니다"
      />

      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="prose prose-lg max-w-none">

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제1조 (목적)</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                본 약관은 다락방창고(이하 "회사")가 제공하는 창고 임대 서비스(이하 "서비스")의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제2조 (용어의 정의)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>"서비스"라 함은 회사가 제공하는 셀프 스토리지(창고 임대) 서비스를 의미합니다.</li>
                <li>"이용자"라 함은 본 약관에 따라 회사가 제공하는 서비스를 이용하는 자를 말합니다.</li>
                <li>"보관물품"이라 함은 이용자가 회사의 창고에 보관하는 물품을 의미합니다.</li>
                <li>"계약기간"이라 함은 이용자가 서비스를 이용하기로 약정한 기간을 의미합니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제3조 (약관의 효력 및 변경)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>본 약관은 서비스를 이용하고자 하는 모든 이용자에게 그 효력이 발생합니다.</li>
                <li>회사는 필요한 경우 관련 법령을 위배하지 않는 범위 내에서 본 약관을 변경할 수 있습니다.</li>
                <li>약관이 변경되는 경우, 회사는 변경사항을 시행일자 7일 전부터 공지합니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제4조 (서비스의 제공)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>회사는 이용자에게 창고 공간을 임대하여 물품을 보관할 수 있는 서비스를 제공합니다.</li>
                <li>서비스는 연중무휴 24시간 이용 가능함을 원칙으로 합니다.</li>
                <li>회사는 시설 점검, 보수 등 필요한 경우 서비스 제공을 일시 중단할 수 있습니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제5조 (계약의 체결)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>서비스 이용계약은 이용자가 온라인 또는 오프라인으로 신청하고 회사가 이를 승낙함으로써 체결됩니다.</li>
                <li>회사는 다음 각 호에 해당하는 경우 승낙을 거절하거나 유보할 수 있습니다:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                    <li>실명이 아니거나 타인의 명의를 이용한 경우</li>
                    <li>허위 정보를 기재하거나 회사가 요구하는 내용을 기재하지 않은 경우</li>
                    <li>기타 회사가 정한 이용신청 요건이 미비한 경우</li>
                  </ul>
                </li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제6조 (이용요금)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>서비스 이용요금은 회사가 정한 요금표에 따릅니다.</li>
                <li>이용요금은 계약 체결 시 또는 매월 지정된 납부일에 선납하는 것을 원칙으로 합니다.</li>
                <li>이용요금을 납부기한까지 납부하지 않은 경우, 회사는 서비스 제공을 중단할 수 있습니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제7조 (보관 금지 물품)</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                다음 각 호의 물품은 보관할 수 없습니다:
              </p>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>현금, 유가증권, 귀금속, 미술품 등 고가품</li>
                <li>위험물(인화성, 폭발성, 부식성 물질 등)</li>
                <li>동식물 및 부패하기 쉬운 물품</li>
                <li>악취가 나거나 해충이 발생할 우려가 있는 물품</li>
                <li>법령에 의해 소지 또는 유통이 금지된 물품</li>
                <li>기타 회사가 보관 부적합하다고 판단하는 물품</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제8조 (이용자의 의무)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>이용자는 보관 금지 물품을 창고에 보관해서는 안 됩니다.</li>
                <li>이용자는 출입증을 타인에게 양도하거나 대여할 수 없습니다.</li>
                <li>이용자는 창고 시설을 훼손하거나 다른 이용자에게 피해를 주는 행위를 해서는 안 됩니다.</li>
                <li>이용자는 관계 법령, 본 약관 및 회사의 이용정책을 준수해야 합니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제9조 (회사의 의무)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>회사는 안전한 보관 환경을 제공하기 위해 노력합니다.</li>
                <li>회사는 CCTV, 보안시스템 등을 통해 시설의 안전을 관리합니다.</li>
                <li>회사는 이용자의 개인정보를 관련 법령에 따라 보호합니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제10조 (책임의 제한)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>회사는 천재지변, 화재, 도난 등 불가항력으로 인한 보관물품의 손해에 대해 책임을 지지 않습니다.</li>
                <li>이용자가 보관 금지 물품을 보관하여 발생한 손해에 대해서는 회사가 책임을 지지 않습니다.</li>
                <li>보관물품에 대한 보험 가입은 이용자의 책임으로 합니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제11조 (계약의 해지)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>이용자는 최소 7일 전에 회사에 통지함으로써 계약을 해지할 수 있습니다.</li>
                <li>회사는 다음의 경우 계약을 해지할 수 있습니다:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                    <li>이용요금을 2개월 이상 연체한 경우</li>
                    <li>보관 금지 물품을 보관한 경우</li>
                    <li>본 약관을 위반한 경우</li>
                  </ul>
                </li>
                <li>계약 해지 시 환불 및 위약금은 회사의 환불 정책에 따릅니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제12조 (환불)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>중도 해지 시 사용하지 않은 기간에 대해 일할 계산하여 환불합니다.</li>
                <li>단, 계약기간이 1개월 미만인 경우 환불이 제한될 수 있습니다.</li>
                <li>이용자의 귀책사유로 해지하는 경우 위약금이 발생할 수 있습니다.</li>
              </ol>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">제13조 (분쟁 해결)</h2>
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li>본 약관과 관련된 분쟁은 상호 협의하여 해결함을 원칙으로 합니다.</li>
                <li>협의가 이루어지지 않을 경우 관할법원은 회사 소재지 법원으로 합니다.</li>
              </ol>
            </section>

            <div className="mt-16 pt-8 border-t border-gray-200">
              <p className="text-gray-600 text-sm">
                <strong>시행일:</strong> 본 약관은 2024년 1월 1일부터 시행됩니다.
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
