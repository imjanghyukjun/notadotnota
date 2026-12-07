export type Category = 'design' | 'photography'

export const categoryLabels: Record<Category, { ko: string; en: string }> = {
  design: { ko: '그래픽 디자인', en: 'Graphic Design' },
  photography: { ko: '사진', en: 'Photography' },
}

export type Project = {
  slug: string
  title: string
  titleKo: string
  number: string
  category: Category
  year: string
  description: string
  descriptionKo: string
  image: string
  series?: string[]
  alt: string
  maxWidth: number
  aspectRatio: string
  /** 상세 페이지: 매체 정보 */
  media: string
  /** 상세 페이지: 작품 설명 */
  text: string
  /** 상세 페이지: 추가 설명 (흐리게 표시) */
  exhibit: string
  /** 추가 설명 첫 줄 제목 (굵게) */
  exhibitTitle: string
  /** 추가 설명 아래 링크 */
  links: { label: string; url: string }[]
  /** 목록에서 차지할 단 수 (비워두면 자동) */
  cols?: number
}

const LAYOUTS: Pick<Project, 'maxWidth' | 'aspectRatio'>[] = [
  { maxWidth: 1120, aspectRatio: '4 / 5' },
  { maxWidth: 1240, aspectRatio: '3 / 2' },
  { maxWidth: 1040, aspectRatio: '1 / 1' },
  { maxWidth: 1180, aspectRatio: '16 / 10' },
]

type RawItem = {
  filename?: string
  /** 목록에 보일 대표 이미지 (비워두면 series 첫 장) */
  thumb?: string
  /** 상세 페이지에 보일 이미지들 */
  series?: string[]
  category: Category
  titleKo?: string
  year?: string
  mediaKo?: string
  descriptionKo?: string
  /** 추가 설명 — 설명 아래 흐리게 표시 */
  exhibitKo?: string
  /** 추가 설명 첫 줄 제목 — 굵게 (예: 전시 이름) */
  exhibitTitleKo?: string
  /** 추가 설명 아래 링크 — 예: [{ label: 'Buy', url: 'https://…' }] */
  links?: { label: string; url: string }[]
  /** 목록에서 차지할 단 수 — 2, 3, 4, 5 … (비워두면 자동) */
  cols?: number
}

const rawImageList: RawItem[] = [
  // --- 그래픽 디자인 ---
  // 순서를 바꾸려면 { ... } 덩어리째 위아래로 옮기면 됩니다.
  // 이미지는 public/projects/img/design/<폴더>/
  // thumb = 목록에 보일 대표 이미지, series = 상세 페이지 이미지
  // exhibitTitleKo / exhibitKo / links = 회색 추가 설명 (제목은 굵게)

  // 명함
  {
    series: ['design/business-card/01.jpg', 'design/business-card/02.jpg'],
    category: 'design',
    titleKo: '명함',
    year: '2025, 2026',
    mediaKo: '',
    descriptionKo: '',
  },
  // 실눈뜨기
  {
    thumb: 'design/silnun/thumb.jpg',
    series: ['design/silnun/01.jpg'],
    category: 'design',
    titleKo: '실눈뜨기\n촉각적 환경: 시각중심주의 너머의 햅틱과 감각·공간 연구\nAt the Height of the Hand: Haptics Beyond Ocularcentrism',
    year: '2026.11',
    mediaKo: '책, 디지털 프린팅, 무선제본, 덧표지, 150×200mm, 144p',
    descriptionKo: '콜렉티브 전기양(이윤정, 정지윤)의 출판물',
    exhibitKo: '아티스틱 리서치 | 전기양(이윤정, 정지윤)\n디자인 | 콜렉티브 매듭\n아카이브 | 장혁준',
  },
  // XXX 표시제한
  {
    series: ['design/under-erasure/01.jpg'],
    category: 'design',
    titleKo: 'XXX 표시제한 Under Erasure',
    year: '2026.11',
    mediaKo: '포스터, 디지털 프린팅, 420×594mm',
    descriptionKo: '전시 《XXX 표시제한 Under Erasure》의 포스터',
  },
  // 문단
  {
    series: ['design/paragraph/01.jpg'],
    category: 'design',
    titleKo: '문단',
    year: '2026.09',
    mediaKo: '포스터, 디지털 인쇄, 594×841mm',
    descriptionKo: '전시 《책으로부터》 참여작',
    exhibitTitleKo: '책으로부터',
    exhibitKo: '주최: 의정부문화관광재단\n주관: 서울국제도서전\n일정: 2026.9.17~10.30, 10:00~18:00 (화수목금토 운영)\n장소: 의정부문화역 이음 (경기도 의정부시 평화로 525 의정부역 4층)\n전시협찬: 한국공예·디자인문화진흥원 한국출판협동조합\n기획 및 디자인: 나준흠, 성연우, 송주연, 한재원',
  },
  // 간바레
  {
    thumb: 'design/ganbare/thumb.jpg',
    series: ['design/ganbare/01.jpg', 'design/ganbare/02.jpg'],
    category: 'design',
    titleKo: '간바레 Ganbare ガンバレ！',
    year: '2026.08',
    mediaKo: '책, 디지털 프린팅, 무선제본, 120×155mm, 148p',
    descriptionKo: '2026년 교토 마라톤을 달리며 응원을 모았다.\n간바레-콜렉션이다.',
  },
  // 리핏 데님
  {
    series: ['design/refit-denim/01.jpg'],
    category: 'design',
    titleKo: '리핏 데님 Refit Denim',
    year: '2026.05',
    mediaKo: '포스터, fluo print(UV10), 420×594mm',
    descriptionKo: '전시 《페이퍼 바이 페이퍼 2026》 참여작',
    exhibitTitleKo: '페이퍼 바이 페이퍼 2026',
    exhibitKo: '주최: 두성종이\n주관: 바인엑스트라칼라\n일정: 2026.6.15~7.16, 10:00~17:00 (주말 및 공휴일 휴관)\n장소: 인더페이퍼 을지로 (서울 중구 을지로28번길 15, 2층)',
  },
  // 몸을 건너는 몸 — 도록
  {
    thumb: 'design/crossing-bodies-book/thumb.jpg',
    series: ['design/crossing-bodies-book/01.jpg', 'design/crossing-bodies-book/02.jpg', 'design/crossing-bodies-book/03.mp4'],
    category: 'design',
    titleKo: '몸을 건너는 몸 Crossing Bodies',
    year: '2026.04',
    mediaKo: '책, 디지털 프린팅, 무선제본, 덧표지, 135×210mm, 292p',
    descriptionKo: '전시 《몸을 건너는 몸 Crossing Bodies》의 도록',
  },
  // 몸을 건너는 몸 — 포스터
  {
    series: ['design/crossing-bodies-poster/01.jpg'],
    category: 'design',
    titleKo: '몸을 건너는 몸 Crossing Bodies',
    year: '2026.04',
    mediaKo: '포스터, 디지털 프린팅, 420×594mm',
    descriptionKo: '전시 《몸을 건너는 몸 Crossing Bodies》의 포스터',
  },
  // 몸을 건너는 몸 — 리플렛
  {
    series: ['design/crossing-bodies-leaflet/01.jpg', 'design/crossing-bodies-leaflet/02.jpg'],
    category: 'design',
    titleKo: '몸을 건너는 몸 Crossing Bodies',
    year: '2026.04',
    mediaKo: '리플렛, 디지털 프린팅, 3단 접지, 140×297mm',
    descriptionKo: '전시 《몸을 건너는 몸 Crossing Bodies》의 리플렛',
  },
  // 집게 Pinza (새 작업 — 임시 이미지)
  {
    series: ['design/pinza/01.jpg'],
    category: 'design',
    titleKo: '집게 Pinza',
    year: '2026.04',
    mediaKo: '포스터, 디지털 프린팅, 515×728mm',
    descriptionKo: '전시 《Human Signal》 참여작',
    exhibitTitleKo: 'HUMAN SIGNAL',
    exhibitKo: '주최: Oraedorok, 송호성\n일정: 2026.4.25~4.27\n장소: 더코너 33 (서울특별시 강남구 테헤란로 51길 33 B1)',
  },
  // Becoming — 포스터
  {
    series: ['design/becoming-poster/01.jpg'],
    category: 'design',
    titleKo: '나아가는 것이 나아지는 것이다 Becoming',
    year: '2026.03',
    mediaKo: '포스터, 디지털 프린팅, 420×594mm',
    descriptionKo: '전시 《나아가는 것이 나아지는 것이다 Becoming》의 포스터',
  },
  // Becoming — 리플렛
  {
    series: ['design/becoming-leaflet/01.jpg', 'design/becoming-leaflet/02.jpg'],
    category: 'design',
    titleKo: '나아가는 것이 나아지는 것이다 Becoming',
    year: '2026.03',
    mediaKo: '리플렛, 디지털 프린팅, 2단 접지, 148×210mm',
    descriptionKo: '전시 《나아가는 것이 나아지는 것이다 Becoming》의 리플렛',
  },
  // 랭스
  {
    thumb: 'design/reims/thumb.jpg',
    series: ['design/reims/01.jpg', 'design/reims/02.jpg', 'design/reims/03.jpg', 'design/reims/04.jpg', 'design/reims/05.jpg', 'design/reims/06.jpg', 'design/reims/07.jpg'],
    category: 'design',
    titleKo: '랭스 Reims',
    year: '2025.12',
    mediaKo: '책, 오프셋 프린팅, PUR제본, 215×262mm, 336p',
    descriptionKo: '프랑스 랭스 사진 연작을 담은 사진책',
    links: [{ label: 'Buy', url: 'https://pisache.co.kr/product/장혁준-jang-hyukjun-reims-랭스/1896/category/42/display/1/' }],
  },
  // 우연은 없었다
  {
    series: ['design/no-coincidence/01.jpg'],
    category: 'design',
    titleKo: '우연은 없었다 Predestined',
    year: '2025.07',
    mediaKo: '',
    descriptionKo: '전시 《우연은 없었다 Predestined》의 월그래픽',
  },

  // --- 사진 (Photography) ---
  { filename: 'vadsc.jpg', category: 'photography' },
  { filename: '3f.jpg', category: 'photography' },
  { filename: '1.jpg', category: 'photography' },
  { filename: '666.jpg', category: 'photography' },
  { filename: 'vdvs.jpg', category: 'photography' },
  { filename: '_5.jpg', category: 'photography' },
  { filename: 'ccc.jpg', category: 'photography' },
  { filename: 'vscd.jpg', category: 'photography' },
  { filename: '3.jpg', category: 'photography' },
  { filename: 'cvdccc.jpg', category: 'photography' },
  { filename: '2.jpg', category: 'photography' },
  { filename: 'f.jpg', category: 'photography' },
  { filename: '6.jpg', category: 'photography' },
  { filename: 'v.jpg', category: 'photography' },
  { filename: 'vddd.jpg', category: 'photography' },
  { series: ['fdsv.jpg', 'vdsdcsa.jpg'], category: 'photography' },
]

let designCount = 0
let photoCount = 0

const projectData: Omit<Project, 'maxWidth' | 'aspectRatio'>[] = rawImageList.map((item, idx) => {
  const isSeries = Boolean(item.series && item.series.length > 0)
  const firstPath = item.thumb ?? (isSeries ? item.series![0] : item.filename!)

  const fileNameOnly = firstPath.split('/').pop() || ''
  const match = fileNameOnly.match(/d\.(\d+)/)

  let numStr = ''
  let currentPhotoIndex = 0

  if (item.category === 'design' && match) {
    numStr = String(match[1]).padStart(2, '0')
  } else {
    const currentCount = item.category === 'design' ? designCount++ : photoCount++
    numStr = String(currentCount).padStart(2, '0')
    if (item.category === 'photography') {
      currentPhotoIndex = currentCount + 1
    }
  }

  const mainImage = `/projects/img/${firstPath}`
  const seriesImages = isSeries ? item.series!.map((f) => `/projects/img/${f}`) : undefined

  // 사진 카테고리는 번호와 동일한 p.1, p.2 형태를 좌상단 및 본문 제목으로 완전히 동기화
  const title = item.category === 'photography' 
    ? `p.${currentPhotoIndex}` 
    : (item.titleKo || '')

  const year = item.category === 'photography'
    ? '2026'
    : (item.year || '')

  const fullDescription = item.category === 'photography'
    ? ''
    : [item.mediaKo, item.descriptionKo].filter(Boolean).join('\n\n')

  return {
    slug: `project-${idx}`,
    title: title,
    titleKo: title,
    number: numStr,
    category: item.category,
    year: year,
    description: fullDescription,
    descriptionKo: fullDescription,
    image: mainImage,
    series: seriesImages,
    alt: `Project ${numStr}`,
    media: item.mediaKo || '',
    text: item.descriptionKo || '',
    exhibit: item.exhibitKo || '',
    exhibitTitle: item.exhibitTitleKo || '',
    links: item.links || [],
    cols: item.cols,
  }
})

export const projects: Project[] = projectData.map((project, i) => ({
  ...project,
  ...LAYOUTS[i % LAYOUTS.length],
}))

export const homeSlides: Project[] = [...projects, ...projects].slice(0, 8)