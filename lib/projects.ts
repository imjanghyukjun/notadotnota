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
  /** 상세 페이지: 전시 설명 원본 (흐리게 표시) */
  exhibit: string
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
  /** 전시 설명 원본 — 설명 아래 흐리게 표시 (전시 포스터·디자인일 때) */
  exhibitKo?: string
  /** 목록에서 차지할 단 수 — 2, 3, 4, 5 … (비워두면 자동) */
  cols?: number
}

const rawImageList: RawItem[] = [
  // --- 그래픽 디자인 ---
  // 순서를 바꾸려면 { ... } 덩어리째 위아래로 옮기면 됩니다.
  // 이미지는 public/projects/img/design/<폴더>/ (scripts/import-design-images.sh 로 복사)
  // thumb = 목록에 보일 대표 이미지, series = 상세 페이지 이미지

  // 명함
  {
    series: ['design/business-card/01.jpg', 'design/business-card/02.jpg'],
    category: 'design',
    titleKo: '명함',
    year: '2025, 2026',
    mediaKo: '',
    descriptionKo: '',
  },
  // 간바레
  {
    thumb: 'design/ganbare/thumb.jpg',
    series: ['design/ganbare/01.jpg', 'design/ganbare/02.jpg'],
    category: 'design',
    titleKo: '간바레 Ganbare ガンバレ！',
    year: '2026, 장혁준 Jang Hyukjun',
    mediaKo: '책, 디지털 프린팅, 무선제본, 120x155mm, 148p.',
    descriptionKo: '2026년 교토 마라톤을 달리며 응원을 모았다. 간바레-콜렉션이다.',
  },
  // 몸을 건너는 몸 — 도록
  {
    thumb: 'design/crossing-bodies-book/thumb.jpg',
    series: ['design/crossing-bodies-book/01.jpg', 'design/crossing-bodies-book/02.jpg', 'design/crossing-bodies-book/03.mp4'],
    category: 'design',
    titleKo: '몸을 건너는 몸 Crossing Bodies',
    year: '2026, 콜렉티브 매듭 Collective Maedeup',
    mediaKo: '책, 디지털 프린팅, 무선제본, 135x210mm, 292p.',
    descriptionKo: '콜렉티브 매듭 Collective Maedeup의 전시 《몸을 건너는 몸 Crossing Bodies》과 연계하여 출판되었다.',
  },
  // 몸을 건너는 몸 — 리플렛
  {
    series: ['design/crossing-bodies-leaflet/01.jpg', 'design/crossing-bodies-leaflet/02.jpg'],
    category: 'design',
    titleKo: '몸을 건너는 몸 Crossing Bodies',
    year: '2026',
    mediaKo: '리플렛, 디지털 프린팅, 3단 접지, 140x297mm.',
    descriptionKo: '전시 《몸을 건너는 몸 Crossing Bodies》의 리플렛이다.',
  },
  // 몸을 건너는 몸 — 포스터
  {
    series: ['design/crossing-bodies-poster/01.jpg'],
    category: 'design',
    titleKo: '몸을 건너는 몸 Crossing Bodies',
    year: '2026',
    mediaKo: '포스터, 디지털 프린팅, 420x594mm.',
    descriptionKo: '전시 《몸을 건너는 몸 Crossing Bodies》의 포스터이다.',
  },
  // 리핏 데님
  {
    series: ['design/refit-denim/01.jpg'],
    category: 'design',
    titleKo: '리핏 데님 Refit Denim',
    year: '2026',
    mediaKo: '포스터, fluo print(UV10), 420x594mm.',
    descriptionKo: '전시 《페이퍼 바이 페이퍼 2026》 참여작이다.\n\n파쇄된 원단 조각이 투입되어 실로 짜이기 전까지의 재생 공정 도면. [1]: 원단 조각(‘리핏 데님’에는 데님 폐기물 40%가 포함된다)을 투입한다. [2]~[9]: 낙면(솜 부스러기, 리핏의 재료로서 질감을 형성한다)이 발생한다. [리핏 데님]: 섬유 가공 부산물로 만들어진 재생지, 비목재지다.',
    exhibitKo: '《페이퍼 바이 페이퍼 2026》는 두성종이와 바인엑스트라칼라, 그리고 16명의 참여 디자이너가 함께하는 전시입니다. 참여 디자이너는 두성종이 인더페이퍼의 종이를 탐색하고 선정한 뒤, 참여자 간 공유의 과정을 통해 새 종이를 부여받아 관련 정서와 정보를 차용해 하나의 포스터를 완성하게 됩니다.',
  },
  // 문단
  {
    series: ['design/paragraph/01.jpg'],
    category: 'design',
    titleKo: '문단',
    year: '2026',
    mediaKo: '포스터',
    descriptionKo: '전시 《책으로부터》 참여작이다.\n\n문단과 포스터는 대체로 어려움 없이 읽히기 위해 설계된다는 점에서, 또 저마다 다른 내용과 모양을 갖는다는 점에서 상당 부분 서로 닮아 있다. 문단 하나는 그 자체로 한 장의 포스터가 될 수 있다.',
    exhibitKo: '《책으로부터》는 《책의 자리》의 연계 프로그램으로, 책의 형태를 고민해 온 26인의 그래픽 디자이너가 ‘책을 이루는 것은 무엇인가’라는 질문에 답하는 포스터 전시다. 디자이너들은 표지, 여백, 본문 등 책을 이루는 요소를 각자의 경험으로 바라보고 저마다의 시각 언어로 다시 해석한다. 책을 만드는 이들의 시선을 따라, 우리는 익숙했던 책의 모습을 다시 들여다본다.\n\n2026. 9. 17-10. 30, 10:00-18:00, 화수목금토 운영\n경기도 의정부시 평화로 525 의정부역 4층, 의정부문화역 이음\n\n주최 의정부문화관광재단\n주관 서울국제도서전\n전시협찬 한국공예·디자인문화진흥원 한국출판협동조합\n\n기획 및 디자인\n나준흠, 성연우, 송주연, 한재원',
  },
  // Becoming — 리플렛 (새 작업)
  {
    series: ['design/becoming-leaflet/01.jpg', 'design/becoming-leaflet/02.jpg'],
    category: 'design',
    titleKo: '나아가는 것이 나아지는 것이다 Becoming',
    year: '2026',
    mediaKo: '',
    descriptionKo: '전시 《나아가는 것이 나아지는 것이다 Becoming》을 위한 그래픽이다.',
  },
  // Becoming — 포스터 (새 작업)
  {
    series: ['design/becoming-poster/01.jpg'],
    category: 'design',
    titleKo: '나아가는 것이 나아지는 것이다 Becoming',
    year: '2026',
    mediaKo: '',
    descriptionKo: '전시 《나아가는 것이 나아지는 것이다 Becoming》을 위한 포스터이다.',
  },
  // 실눈뜨기
  {
    thumb: 'design/silnun/thumb.jpg',
    series: ['design/silnun/01.jpg'],
    category: 'design',
    titleKo: '실눈뜨기',
    year: '2026, 전기양(이윤정, 정지윤)',
    mediaKo: '책, 디지털 프린팅, 무선제본, 150x200mm, 144p.',
    descriptionKo: '전기양(이윤정, 정지윤)의 2026 아트콜라이더 결과보고를 위한 책.',
  },
  // NoKangaroos (새 작업)
  {
    thumb: 'design/no-kangaroos/thumb.jpg',
    series: ['design/no-kangaroos/01.jpg'],
    category: 'design',
    titleKo: 'No Beef, No Kangaroos, No Koalas, No Coffee, (...)',
    year: '2026, The Farewell Party',
    mediaKo: '책, 디지털 프린팅, 밴드 제본, 210x297mm, 112p.',
    descriptionKo: 'TFP(The Farewell Party)의 Taipei Artbook Fair 참여를 위한 책 《No Beef, No Kangaroos, No Koalas, No Coffee, (...)》이다.',
  },
  // XXX 표시제한
  {
    series: ['design/under-erasure/01.jpg'],
    category: 'design',
    titleKo: 'XXX 표시제한',
    year: '2026',
    mediaKo: '포스터, 디지털 프린팅, 420x594mm.',
    descriptionKo: '전시 《XXX 표시제한 Under Erasure》을 위한 포스터이다.',
    exhibitKo: '모호한 X 아래, 세 차례의 망설임. 우리는 때로 스스로를 읽을 수 없게 하고—침묵하고, 꾀를 내어 유의미한 상황을 벗어나고—모면하고, 끝내 모든 걸 지워낼 수 없어 흔적을 남긴다—유예한다.\n\n2026. 11. 18 (수) – 11. 25 (수). 13:00 – 19:00 / 월요일 휴관.\n\n스투디야, 서울 중구 청파로 443 2동.',
  },
  // 랭스 (새 작업)
  {
    thumb: 'design/reims/thumb.jpg',
    series: ['design/reims/01.jpg', 'design/reims/02.jpg', 'design/reims/03.jpg', 'design/reims/04.jpg', 'design/reims/05.jpg', 'design/reims/06.jpg', 'design/reims/07.jpg'],
    category: 'design',
    titleKo: '랭스 Reims',
    year: '2025, 장혁준 Jang Hyukjun',
    mediaKo: '책, 오프셋 프린팅, PUR제본, 215x262mm, 336p.',
    descriptionKo: '',
  },
  // 가장 검소한 언어가… (새 작업)
  {
    series: ['design/frugal-language/01.jpg'],
    category: 'design',
    titleKo: '가장 검소한 언어가 작품에 대한 가장 적절한 설명을 제공할 가능성이 높다',
    year: '2025',
    mediaKo: '',
    descriptionKo: '',
  },
  // 우연은 없었다 (새 작업)
  {
    series: ['design/no-coincidence/01.jpg'],
    category: 'design',
    titleKo: '우연은 없었다',
    year: '2025',
    mediaKo: '',
    descriptionKo: '',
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
    cols: item.cols,
  }
})

export const projects: Project[] = projectData.map((project, i) => ({
  ...project,
  ...LAYOUTS[i % LAYOUTS.length],
}))

export const homeSlides: Project[] = [...projects, ...projects].slice(0, 8)