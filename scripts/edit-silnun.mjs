// 실눈뜨기 작업 글 수정 (일회용)
// 사용법 (프로젝트 폴더에서): node scripts/edit-silnun.mjs
import fs from 'node:fs'

const file = 'lib/projects.ts'
let s = fs.readFileSync(file, 'utf8')

const values = {
  titleKo: '실눈뜨기',
  year: '2026',
  mediaKo: '책, 오프셋 인쇄, 무선제본, 덧표지, 150×200mm, 144p.',
  descriptionKo: '',
  exhibitKo: '',
}

const at = s.indexOf('design/silnun/')
if (at === -1) {
  console.log('실눈뜨기 작업을 찾지 못했어요.')
  process.exit(1)
}
const start = s.lastIndexOf('\n  {', at)
const end = s.indexOf('\n  },', at)
let block = s.slice(start, end)

const str = "'(?:[^'\\\\]|\\\\.)*'" // 작은따옴표 문자열
for (const [key, value] of Object.entries(values)) {
  const re = new RegExp(`(\\n\\s*${key}: )${str},`)
  if (re.test(block)) {
    block = block.replace(re, (_, head) => `${head}'${value}',`)
  } else if (value) {
    block += `\n    ${key}: '${value}',`
  }
}

s = s.slice(0, start) + block + s.slice(end)
fs.writeFileSync(file, s)
console.log('✓ 실눈뜨기 수정 완료')
console.log(block.trim())
