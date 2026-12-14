'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { projects } from '@/lib/projects'
import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/contact'

/* =========================================================
   화면 구성
   - 처음: 화면 중앙에 메뉴 한 줄
   - #about        소개
   - #design       그래픽 디자인 목록 (5단부터)
   - #design/0     그래픽 디자인 상세 (번호 = 목록 순서)
   - #photo        사진 목록 (6단부터)
   스타일은 app/site.css
   ========================================================= */

type View = 'home' | 'about' | 'design' | 'photo' | 'detail'

const design = projects.filter((p) => p.category === 'design')
const photos = projects.filter((p) => p.category === 'photography')

// 그래픽 디자인: 전부 같은 폭으로 한 줄 (맨 위 이미지 폭 = 2단)
const DESIGN_COLS = 2
// 사진: 화면 폭에 따라 4 · 5 · 6 열 그리드 (app/site.css)

const NOTE = '계속해서 작업-정리-분류-업데이트 됩니다.'

function readHash(): { view: View; index: number } {
  const [key, sub] = window.location.hash.replace(/^#/, '').split('/')
  if (key === 'design' && sub !== undefined && design[Number(sub)]) {
    return { view: 'detail', index: Number(sub) }
  }
  if (key === 'about' || key === 'design' || key === 'photo') return { view: key, index: -1 }
  return { view: 'home', index: -1 }
}

/* 이미지/영상 — 불러오기 전엔 검은 자리, 불러오면 원본 비율 */
function Media({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  const markIfDone = useCallback((el: HTMLImageElement | null) => {
    if (el && el.complete && el.naturalWidth > 0) el.dataset.loaded = '1'
  }, [])

  if (src.toLowerCase().endsWith('.mp4')) {
    return <video src={encodeURI(src)} autoPlay muted loop playsInline controls data-loaded="1" />
  }
  return (
    <img
      ref={markIfDone}
      src={encodeURI(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={(e) => {
        e.currentTarget.dataset.loaded = '1'
      }}
    />
  )
}

/* 《 》〈 〉「 」『 』 — 한글 폰트에서 이 기호들은 전각(글자 한 칸)이라
   바깥쪽에 반 칸 여백이 생김 → 그 반 칸을 줄여서 붙여 보이게 */
const OPEN_MARKS = ['《', '〈', '「', '『']
const CLOSE_MARKS = ['》', '〉', '」', '』']
function Typeset({ text }: { text: string }) {
  return (
    <>
      {text.split(/([《〈「『》〉」』])/).map((part, i) =>
        OPEN_MARKS.includes(part) ? (
          <span key={i} className="jh-mark-open">{part}</span>
        ) : CLOSE_MARKS.includes(part) ? (
          <span key={i} className="jh-mark-close">{part}</span>
        ) : (
          part
        ),
      )}
    </>
  )
}

/* 클립보드 API 가 안 될 때 쓰는 예전 방식 복사 */
function fallbackCopy(text: string) {
  const t = document.createElement('textarea')
  t.value = text
  t.style.position = 'fixed'
  t.style.opacity = '0'
  document.body.appendChild(t)
  t.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {}
  t.remove()
  return ok
}

export function Site() {
  const [view, setView] = useState<View>('home')
  const [index, setIndex] = useState(-1)
  const [grid, setGrid] = useState(false)
  // 모바일(마우스 없는 기기) 사진: 누르면 컬러 유지, 다시 누르면 흑백. 최대 2장
  const [colored, setColored] = useState<string[]>([])
  const toggleColor = (slug: string) => {
    if (!window.matchMedia('(hover: none)').matches) return
    setColored((c) => (c.includes(slug) ? c.filter((s) => s !== slug) : [...c, slug].slice(-2)))
  }
  const lastView = useRef<View>('home')
  const lineRef = useRef<HTMLSpanElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  // 이메일 누르면 복사 → 'copied' 표시
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef<number | undefined>(undefined)
  const copyEmail = (e: React.MouseEvent) => {
    e.preventDefault()
    const done = () => {
      setCopied(true)
      window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 1600)
    }
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(EMAIL).then(done, () => fallbackCopy(EMAIL) && done())
    } else if (fallbackCopy(EMAIL)) done()
  }
  const pathRef = useRef<SVGLineElement>(null)

  /* ---------- 주소(#) ↔ 화면 ---------- */
  useEffect(() => {
    const apply = () => {
      const next = readHash()
      const prev = lastView.current
      // 목록 ↔ 상세 사이에선 스크롤 위치 유지, 그 외에는 맨 위로
      const inDesign = (v: View) => v === 'design' || v === 'detail'
      const keep = inDesign(prev) && inDesign(next.view)
      if (!keep) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      lastView.current = next.view
      setView(next.view)
      setIndex(next.index)
    }

    // 화면 전환: 이전 화면이 사라지면서 다음 화면이 겹쳐 나타나는 페이드
    // (지원 브라우저: 크롬·사파리 18+ / 그 외에는 site.css 의 페이드인으로 대체)
    const sync = () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
      if (doc.startViewTransition && !reduce) {
        doc.startViewTransition(() => flushSync(apply))
      } else {
        apply()
      }
    }

    apply() // 처음 열 때는 전환 없이
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  /* ---------- 메뉴를 화면 정중앙에 맞추는 계산 ---------- */
  useLayoutEffect(() => {
    const root = document.documentElement
    const layout = () => {
      const line = lineRef.current
      if (!line) return
      const vw = root.clientWidth // 스크롤바 제외
      const vh = window.innerHeight
      const lh = parseFloat(getComputedStyle(root).getPropertyValue('--jh-lh')) || 20
      const m = Math.max(16, vw * 0.0266)
      const narrow = vw <= 760

      root.style.setProperty('--jh-vw', `${vw}px`)
      root.style.setProperty('--jh-nav-left', `${narrow ? m : Math.round((vw - line.getBoundingClientRect().width) / 2)}px`)
      root.style.setProperty('--jh-nav-top', `${Math.round((vh - lh) / 2)}px`)
      root.style.setProperty('--jh-nav-h', `${line.getClientRects().length * lh}px`)
    }
    layout()
    window.addEventListener('resize', layout)
    document.fonts?.ready.then(layout)
    return () => window.removeEventListener('resize', layout)
  }, [])

  /* ---------- 마우스 → 가장 가까운 대상의 왼쪽 위 모서리까지 선 ----------
     처음 화면: 메뉴 버튼 왼쪽 위 / 그래픽 디자인 목록: 작업 이미지 정중앙
     선 색은 뒤 배경과 반전 (app/site.css 의 .jh-path) */
  useEffect(() => {
    if (view !== 'home' && view !== 'design') return
    if (!window.matchMedia('(hover: hover)').matches) return // 터치 기기는 없음
    let frame = 0
    let x = 0
    let y = 0
    let hasPointer = false

    const targets = (): Element[] =>
      view === 'home'
        ? Array.from(lineRef.current?.querySelectorAll('a') ?? [])
        : Array.from(document.querySelectorAll('.jh-list--design .jh-item'))

    const draw = () => {
      frame = 0
      const path = pathRef.current
      const line = lineRef.current
      if (!path || !line || !hasPointer) return
      // 마우스가 메뉴 글자 상자 위에 있으면 선 숨김
      const box = line.getBoundingClientRect()
      if (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom) {
        path.style.opacity = '0'
        return
      }
      let best: DOMRect | null = null
      let bestD = Infinity
      for (const el of targets()) {
        const r = el.getClientRects()[0]
        if (!r) continue
        // 대상 상자에서 마우스까지 가장 가까운 거리
        const dx = Math.max(r.left - x, 0, x - r.right)
        const dy = Math.max(r.top - y, 0, y - r.bottom)
        const d = Math.hypot(dx, dy)
        if (d < bestD) {
          bestD = d
          best = r
        }
      }
      if (!best) return
      const r = best as DOMRect
      path.setAttribute('x1', String(x))
      path.setAttribute('y1', String(y))
      // 처음 화면: 버튼 왼쪽 위 모서리 / 그래픽 디자인 목록: 이미지 정중앙
      const atCenter = view === 'design'
      path.setAttribute('x2', String(atCenter ? r.left + r.width / 2 : r.left))
      path.setAttribute('y2', String(atCenter ? r.top + r.height / 2 : r.top))
      path.style.opacity = '1'
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      hasPointer = true
      request()
    }
    const onLeave = () => {
      hasPointer = false
      if (pathRef.current) pathRef.current.style.opacity = '0'
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('scroll', request, { passive: true }) // 스크롤로 목록이 움직여도 따라감
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', request)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
    }
  }, [view])

  /* ---------- 상세 이미지 슬라이드: 이전/다음 ---------- */
  const [slide, setSlide] = useState(0)
  useEffect(() => setSlide(0), [index])
  // 슬라이더 커서 색: 마우스 아래 이미지 밝기를 샘플링
  const toneCache = useRef(new Map<string, { w: number; h: number; d: Uint8ClampedArray }>())
  const onSliderMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget
    const track = stripRef.current
    let tone = 'dark'
    const img = track?.children[Math.round(track.scrollLeft / Math.max(1, track.clientWidth))]?.querySelector('img')
    if (img && img.complete && img.naturalWidth) {
      const r = img.getBoundingClientRect()
      const s = Math.min(r.width / img.naturalWidth, r.height / img.naturalHeight)
      const cw = img.naturalWidth * s, ch = img.naturalHeight * s
      const fx = (e.clientX - (r.left + (r.width - cw) / 2)) / cw
      const fy = (e.clientY - (r.top + (r.height - ch) / 2)) / ch
      if (fx >= 0 && fx <= 1 && fy >= 0 && fy <= 1) {
        let c = toneCache.current.get(img.currentSrc)
        if (!c) {
          try {
            const w = 64, h = Math.max(1, Math.round((64 * img.naturalHeight) / img.naturalWidth))
            const cv = document.createElement('canvas'); cv.width = w; cv.height = h
            const ctx = cv.getContext('2d')!
            ctx.drawImage(img, 0, 0, w, h)
            c = { w, h, d: ctx.getImageData(0, 0, w, h).data }
            toneCache.current.set(img.currentSrc, c)
          } catch { c = undefined }
        }
        if (c) {
          const cx = Math.round(fx * (c.w - 1)), cy = Math.round(fy * (c.h - 1))
          let sum = 0, n = 0
          for (let y = cy - 1; y <= cy + 1; y++) for (let x = cx - 1; x <= cx + 1; x++) {
            if (x < 0 || y < 0 || x >= c.w || y >= c.h) continue
            const i = (y * c.w + x) * 4
            sum += 0.2126 * c.d[i] + 0.7152 * c.d[i + 1] + 0.0722 * c.d[i + 2]; n++
          }
          if (n && sum / n > 110) tone = 'light'
        }
      }
    }
    if (box.dataset.tone !== tone) box.dataset.tone = tone
  }, [])

  const goSlide = useCallback((d: number) => {
    const el = stripRef.current
    if (!el) return
    const n = el.children.length
    if (n < 2) return
    const i = Math.round(el.scrollLeft / el.clientWidth)
    const next = (i + d + n) % n // 끝에서 다음 → 처음으로
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
  }, [])
  // 키보드 ← → 로도 넘기기
  useEffect(() => {
    if (view !== 'detail') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goSlide(1)
      if (e.key === 'ArrowLeft') goSlide(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view, goSlide])

  /* ---------- 상세 열려 있을 때 뒤 페이지 스크롤 막기 ---------- */
  useEffect(() => {
    // 상세가 열리면 뒤 목록 스크롤 잠금
    document.body.style.overflow = view === 'detail' ? 'hidden' : ''
  }, [view])

  /* ---------- 키보드: ESC 뒤로, G 그리드 ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.('input, textarea')) return
      if (e.key === 'Escape') {
        if (view === 'detail') window.location.hash = 'design'
        else if (view !== 'home') window.location.hash = ''
      }
      if (e.key === 'g' || e.key === 'G') setGrid((g) => !g)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view])

  const activeKey = view === 'detail' ? 'design' : view
  const on = (key: string) => (activeKey === key ? 'is-active' : undefined)
  const project = view === 'detail' ? design[index] : undefined
  const detailImages = project ? (project.series?.length ? project.series : [project.image]) : []

  return (
    <div className="jh" data-view={view}>
      <h1 className="sr-only">장혁준 Jang Hyukjun</h1>

      {/* ---------- 메뉴 ---------- */}
      {/* 처음으로 가는 ← : 메뉴 밖에 따로 두어 뒤 배경과 반전되게 (app/site.css) */}
      <a className="jh-home-back" href="#" aria-label="처음으로">
        ←
      </a>
      <nav className="jh-nav">
        <span className="jh-nav__line" ref={lineRef}>
          <a href="#about" className={on('about')}>
            <span lang="ko">장혁준</span> <span className="jh-en">Jang Hyukjun</span>
          </a>
          <span className="jh-sep">{' ( '}</span>
          <a href="#design" className={on('design')}>
            <span lang="ko">그래픽 디자인</span> <span className="jh-en">Graphic Design</span>
          </a>
          <span className="jh-sep">{' ( '}</span>
          <a href="#photo" className={on('photo')}>
            <span lang="ko">사진</span> <span className="jh-en">Photography</span>
          </a>
          {/* 이메일: 모바일에서는 숨김 → 소개(장혁준)로 이동 */}
          <span className="jh-sep jh-mail">{' ( '}</span>
          {/* 이메일: 누르면 복사, 아래에 copied 표시 */}
          <span className="jh-mail jh-mail-wrap">
            <a href={`mailto:${EMAIL}`} onClick={copyEmail}>
              {EMAIL}
            </a>
            {copied && <span className="jh-copied">copied</span>}
          </span>
          {/* 인스타그램: 모바일에서는 숨김 (app/site.css) */}
          <span className="jh-sep jh-insta">{' ( '}</span>
          <a className="jh-insta" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            instagram@{INSTAGRAM_HANDLE}
          </a>
        </span>
      </nav>

      {/* ---------- 처음 화면: 마우스와 메뉴를 잇는 선 ---------- */}
      {(view === 'home' || view === 'design') && (
        <svg className="jh-path" aria-hidden>
          <line ref={pathRef} style={{ opacity: 0 }} />
        </svg>
      )}

      {/* ---------- 소개 ---------- */}
      <section className="jh-about" lang="ko">
        <div className="jh-about__left">
          <p>그래픽 디자이너 Graphic Designer, 사진가 Photographer</p>
          <p>
            촬영 업무를 포함하여 각종 디자인 프로젝트
            <br />및 협업 기회를 찾고 있습니다.
          </p>
        </div>
        <address className="jh-about__right">
          <p>
            <a href="tel:+821033152384">(+82) 10-3315-2384</a>
            {/* 모바일에서만: 메뉴에서 뺀 이메일·인스타그램 */}
            <span className="jh-mobile-only">
              <br />
              <span className="jh-mail-wrap">
                <a href={`mailto:${EMAIL}`} onClick={copyEmail}>
                  {EMAIL}
                </a>
                {copied && <span className="jh-copied">copied</span>}
              </span>
              <br />
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                instagram@{INSTAGRAM_HANDLE}
              </a>
            </span>
          </p>
          <p>
            <span className="tabular-nums">309-54-77132</span>
            <br />
            서울 종로구 종로54길 29-4
            <br />
            503, 504
          </p>
        </address>
      </section>

      {/* ---------- 그래픽 디자인 목록 ---------- */}
      <section className="jh-list jh-list--design">
        {design.map((p, i) => (
          <a key={p.slug} href={`#design/${i}`} className={`jh-item jh-w${DESIGN_COLS}`}>
            <Media src={p.image} alt={p.title || p.alt} eager={i < 2} />
          </a>
        ))}
        <p className="jh-note">
          +<br />
          {NOTE}
        </p>
      </section>

      {/* ---------- 사진 목록 ---------- */}
      <section className="jh-list jh-list--photo">
        <div className="jh-photo-grid">
          {photos.map((p, i) => (
            <figure
              key={p.slug}
              className={`jh-photo${colored.includes(p.slug) ? ' is-color' : ''}`}
              onClick={() => toggleColor(p.slug)}
            >
              <Media src={p.image} alt={p.alt} eager={i < 6} />
            </figure>
          ))}
        </div>
        <p className="jh-note">
          +<br />
          {NOTE}
        </p>
      </section>

      {/* ---------- 그래픽 디자인 상세 ---------- */}
      {/* 반투명 흰 창 — 빈 곳을 누르면 목록으로 */}
      <div
        className="jh-paper"
        onClick={() => {
          window.location.hash = 'design'
        }}
      />
      <section className="jh-detail" aria-hidden={!project}>
        {project && (
          <>
            {/* 목록으로 돌아가기 ← : 제목 바로 위 */}
            <a className="jh-close" href="#design" aria-label="목록으로">
              ←
            </a>

            {/* 1단: 제목(굵게) · 연도 */}
            <div className="jh-detail__c1">
              <p className="jh-pre">
                {project.title && (
                  <strong className="jh-title">
                    <Typeset text={project.title} />
                  </strong>
                )}
                {project.year && (
                  <>
                    {project.title && '\n'}
                    <Typeset text={project.year} />
                  </>
                )}
              </p>
            </div>

            {/* 2단: 매체 · (띄고) 설명 · (띄고) 회색 추가 설명 */}
            <div className="jh-detail__c2">
              {project.media && <p className="jh-pre"><Typeset text={project.media} /></p>}
              {project.text && <p className="jh-pre"><Typeset text={project.text} /></p>}
              {(project.exhibitTitle || project.exhibit || project.links.length > 0) && (
                <p className="jh-pre jh-exhibit">
                  {project.exhibitTitle && (
                    <strong>
                      <Typeset text={project.exhibitTitle} />
                      {'\n'}
                    </strong>
                  )}
                  {project.exhibit && <Typeset text={project.exhibit.replace(/\n\s*\n/g, '\n')} />}
                  {project.links.map((l, i) => (
                    <span key={l.url}>
                      {(project.exhibitTitle || project.exhibit || i > 0) && '\n'}
                      <a href={l.url} target="_blank" rel="noopener noreferrer">
                        {l.label}
                      </a>
                    </span>
                  ))}
                </p>
              )}
            </div>

            {/* 3–4단: 이미지 슬라이드 (마우스 올리면 ← → 버튼, 누르면 다음 이미지) */}
            <div className="jh-slider" key={project.slug} data-tone="dark" onMouseMove={onSliderMove}>
              <div
                className="jh-slider__track"
                ref={stripRef}
                onScroll={(e) => {
                  const el = e.currentTarget
                  setSlide(Math.round(el.scrollLeft / el.clientWidth))
                }}
              >
                {detailImages.map((src, i) => (
                  <div className="jh-slide" key={src}>
                    <Media src={src} alt={`${project.title} ${i + 1}`} eager={i < 2} />
                  </div>
                ))}
              </div>
              {detailImages.length > 1 && (
                <>
                  <button type="button" className="jh-slider__btn is-prev" aria-label="이전 이미지" onClick={() => goSlide(-1)}>
                    <span>←</span>
                  </button>
                  <button type="button" className="jh-slider__btn is-next" aria-label="다음 이미지" onClick={() => goSlide(1)}>
                    <span>→</span>
                  </button>
                  <span className="jh-slider__count">
                    {slide + 1} / {detailImages.length}
                  </span>
                </>
              )}
            </div>
          </>
        )}
      </section>

      {/* ---------- 그리드 확인용 (키보드 G) ---------- */}
      {grid && (
        <div className="jh-grid" aria-hidden>
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      )}
    </div>
  )
}
