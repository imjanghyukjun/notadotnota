// 설명(descriptionKo) 뒤쪽의 전시 설명 원문을 exhibitKo 로 옮기는 일회용 스크립트
// 사용법 (프로젝트 폴더에서): node scripts/move-exhibit.mjs
import fs from 'node:fs'

const file = 'lib/projects.ts'
let s = fs.readFileSync(file, 'utf8')

// 이 문구부터 끝까지를 전시 설명 원문으로 옮김
const markers = ['《책으로부터》는', '《페이퍼 바이 페이퍼 2026》는']

for (const m of markers) {
  const sep = '\\n\\n' + m // 파일 안에서는 \n 이 글자 그대로 적혀 있음
  const at = s.indexOf(sep)
  if (at === -1) {
    console.log(`- 건너뜀 (이미 옮겼거나 못 찾음): ${m}`)
    continue
  }
  const lineStart = s.lastIndexOf('descriptionKo: \'', at)
  const indent = s.slice(s.lastIndexOf('\n', lineStart) + 1, lineStart)
  const end = s.indexOf('\',', at) // 설명 문자열 끝
  const exhibit = s.slice(at + 4, end) // 앞의 \n\n 제거

  // 같은 작업에 비어 있는 exhibitKo 줄이 있으면 지움
  const blockEnd = s.indexOf('\n  },', end)
  let block = s.slice(end + 2, blockEnd).replace(/\n\s*exhibitKo: '[^']*',/, '')

  s = s.slice(0, at) + "',\n" + indent + "exhibitKo: '" + exhibit + "'," + block + s.slice(blockEnd)
  console.log(`✓ 옮김: ${m} …`)
}

fs.writeFileSync(file, s)
