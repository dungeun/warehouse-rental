// 표준 단가표 데이터
export interface PriceTemplate {
  code: string // A20, A10, A07 등
  name: string
  size: string // 평수
  dimensions: string // 실제 크기
  type: 'INDOOR' | 'OUTDOOR'
  boxCapacity: number // 우체국 5호 박스 수용량
  recommendedPrice: number // 권장 월 임대료
  features: string[]
  useCases: string[]
  badge?: string // 인기, 추천 등
}

export const PRICE_TEMPLATES: PriceTemplate[] = [
  // 실내형
  {
    code: 'A20',
    name: 'A20 (하프형)',
    size: '0.4평',
    dimensions: '1.1 × 1.1 × 1.1m',
    type: 'INDOOR',
    boxCapacity: 12,
    recommendedPrice: 50000,
    features: ['항온항습', '실내형', '소형물품'],
    useCases: ['1m 이하의 소형 물품', '박스 보관', '대학생 짐보관, 취미용품'],
  },
  {
    code: 'A10',
    name: 'A10 (실내)',
    size: '0.4평',
    dimensions: '1.1 × 1.1 × 2.2m',
    type: 'INDOOR',
    boxCapacity: 24,
    recommendedPrice: 90000,
    features: ['항온항습', '실내형', '24시간 출입'],
    useCases: ['자전거, 식탁(2인), 퀸 매트리스', '소형냉장고(폭 90cm 이하)', '원룸 이삿짐, 스몰비즈니스 창고'],
    badge: '인기',
  },
  {
    code: 'A07',
    name: 'A07',
    size: '0.55평',
    dimensions: '1.1 × 1.6 × 2.2m',
    type: 'INDOOR',
    boxCapacity: 36,
    recommendedPrice: 110000,
    features: ['항온항습', '실내형', '24시간 출입'],
    useCases: ['자전거, 식탁(4인), 킹 매트리스', '냉장고(폭 90cm 이하)', '원룸 이삿짐, 비즈니스 창고'],
  },
  {
    code: 'A05',
    name: 'A05 (실내)',
    size: '0.8평',
    dimensions: '1.1 × 2.2 × 2.2m',
    type: 'INDOOR',
    boxCapacity: 60,
    recommendedPrice: 150000,
    features: ['항온항습', '실내형', '24시간 출입'],
    useCases: ['가전제품, 킹 매트리스', '냉장고(폭 90cm 이하)', '1톤 트럭 분량의 물건 보관'],
    badge: '추천',
  },
  {
    code: 'A04',
    name: 'A04 (대형)',
    size: '1.0평',
    dimensions: '1.5 × 2.4 × 2.3m',
    type: 'INDOOR',
    boxCapacity: 70,
    recommendedPrice: 180000,
    features: ['항온항습', '실내형', '24시간 출입', '대형물품'],
    useCases: ['가전제품, 대형 가구', '냉장고(폭 90cm 이하)', '1톤 트럭 이상의 물건 보관'],
  },
  // 실외형
  {
    code: 'A10-O',
    name: 'A10 (실외)',
    size: '0.4평',
    dimensions: '1.1 × 1.1 × 2.3m',
    type: 'OUTDOOR',
    boxCapacity: 24,
    recommendedPrice: 70000,
    features: ['실외형', '경제적', '24시간 출입'],
    useCases: ['자전거, 식탁(2인), 퀸 매트리스', '소형냉장고(폭 90cm 이하)', '스몰비즈니스 창고'],
    badge: '인기',
  },
  {
    code: 'A05-O',
    name: 'A05 (실외)',
    size: '0.8평',
    dimensions: '1.1 × 2.3 × 2.3m',
    type: 'OUTDOOR',
    boxCapacity: 60,
    recommendedPrice: 120000,
    features: ['실외형', '경제적', '24시간 출입'],
    useCases: ['킹 매트리스, 가전제품', '냉장고(폭 90cm 이하)', '1톤 트럭 분량의 물건 보관'],
    badge: '추천',
  },
  {
    code: 'A03',
    name: 'A03 (중형)',
    size: '1.3평',
    dimensions: '1.9 × 2.3 × 2.3m',
    type: 'OUTDOOR',
    boxCapacity: 120,
    recommendedPrice: 200000,
    features: ['실외형', '중형', '24시간 출입'],
    useCases: ['대형냉장고, 김치냉장고', '옷장, 소파, 대형 가구', '1톤 트럭 이상 분량'],
  },
  {
    code: 'A02',
    name: 'A02 (대형)',
    size: '2.0평',
    dimensions: '3.0 × 2.3 × 2.3m',
    type: 'OUTDOOR',
    boxCapacity: 150,
    recommendedPrice: 280000,
    features: ['실외형', '대형', '24시간 출입'],
    useCases: ['대형 가구, 모든 가전제품', '대형냉장고, 김치냉장고', '2.5톤 트럭 한 대분 보관'],
  },
  {
    code: 'A01',
    name: 'A01 (특대형)',
    size: '4.1평',
    dimensions: '6.0 × 2.3 × 2.3m',
    type: 'OUTDOOR',
    boxCapacity: 300,
    recommendedPrice: 500000,
    features: ['실외형', '특대형', '24시간 출입'],
    useCases: ['아파트 이삿짐', '대형 비즈니스 창고', '5톤 탑차 한 대분 보관'],
  },
]

// 타입별 템플릿 필터링
export function getTemplatesByType(type: 'INDOOR' | 'OUTDOOR') {
  return PRICE_TEMPLATES.filter(template => template.type === type)
}

// 코드로 템플릿 찾기
export function getTemplateByCode(code: string) {
  return PRICE_TEMPLATES.find(template => template.code === code)
}
