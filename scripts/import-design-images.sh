#!/bin/bash
# =========================================================
# 그래픽 디자인 이미지 가져오기
#
# 사용법 (프로젝트 폴더에서):
#   bash scripts/import-design-images.sh "원본 폴더 경로"
#   → 경로는 Finder 에서 폴더를 터미널로 끌어다 놓으면 자동으로 들어갑니다.
#
# 하는 일:
#   - 원본 파일을 public/projects/img/design/<작업이름>/ 에 영문 이름으로 복사
#     (thb → thumb.jpg, 1·2·3 → 01.jpg·02.jpg·03.jpg)
#   - 긴 변이 2400px 넘는 이미지는 2400px 로 줄이고, 색은 sRGB 로 맞춤
#   - 원본 파일은 건드리지 않음
# =========================================================
set -u

SRC="${1:-}"
if [ -z "$SRC" ] || [ ! -d "$SRC" ]; then
  echo "원본 폴더 경로를 같이 적어주세요."
  echo "예) bash scripts/import-design-images.sh ~/Desktop/포트폴리오"
  exit 1
fi

cd "$(dirname "$0")/.." || exit 1
DEST="public/projects/img/design"
MAX=2400
SRGB="/System/Library/ColorSync/Profiles/sRGB Profile.icc"
mkdir -p "$DEST"

# 원본 파일명 → 새 경로
target_for() {
  case "$1" in
    "D-2025-가장 검소한"*.jpg)                 echo "frugal-language/01.jpg" ;;

    "D-2025-랭스 Reims thb.jpg")               echo "reims/thumb.jpg" ;;
    "D-2025-랭스 Reims 1.jpg")                 echo "reims/01.jpg" ;;
    "D-2025-랭스 Reims 2.jpg")                 echo "reims/02.jpg" ;;
    "D-2025-랭스 Reims 3.jpg")                 echo "reims/03.jpg" ;;
    "D-2025-랭스 Reims 4.jpg")                 echo "reims/04.jpg" ;;
    "D-2025-랭스 Reims 5.jpg")                 echo "reims/05.jpg" ;;
    "D-2025-랭스 Reims 6.jpg")                 echo "reims/06.jpg" ;;
    # 7번은 나중에 저장한 'D-2025-랭스-Reims-7.jpg' 를 씀 ('랭스 Reims 7.jpg' 는 건너뜀)
    "D-2025-랭스-Reims-7.jpg")                 echo "reims/07.jpg" ;;

    "D-2025-우연은 없었다.jpg")                echo "no-coincidence/01.jpg" ;;

    "D-2025"*"명함1.jpg")                     echo "business-card/01.jpg" ;;
    "D-2025"*"명함2.jpg")                     echo "business-card/02.jpg" ;;

    *Ganbare*thb.jpg)                          echo "ganbare/thumb.jpg" ;;
    *Ganbare*1.jpg)                            echo "ganbare/01.jpg" ;;
    *Ganbare*2.jpg)                            echo "ganbare/02.jpg" ;;

    *"Becoming 리플렛 1.jpg")                  echo "becoming-leaflet/01.jpg" ;;
    *"Becoming 리플렛 2.jpg")                  echo "becoming-leaflet/02.jpg" ;;
    *"Becoming 포스터.jpg")                    echo "becoming-poster/01.jpg" ;;

    *"Refit Denim.jpg")                        echo "refit-denim/01.jpg" ;;

    "D-2026-몸을건너는몸 도록 thb.jpg")         echo "crossing-bodies-book/thumb.jpg" ;;
    "D-2026-몸을건너는몸 도록 1.jpg")           echo "crossing-bodies-book/01.jpg" ;;
    "D-2026-몸을건너는몸 도록 2.jpg")           echo "crossing-bodies-book/02.jpg" ;;
    "D-2026-몸을건너는몸 도록 3.mp4")           echo "crossing-bodies-book/03.mp4" ;;
    "D-2026-몸을건너는몸 리플렛 1.jpg")         echo "crossing-bodies-leaflet/01.jpg" ;;
    "D-2026-몸을건너는몸 리플렛 2.jpg")         echo "crossing-bodies-leaflet/02.jpg" ;;
    "D-2026-몸을건너는몸 포스터.jpg")           echo "crossing-bodies-poster/01.jpg" ;;

    "D-2026-문단.jpg")                         echo "paragraph/01.jpg" ;;

    "D-2026-실눈뜨기 thb.jpg")                 echo "silnun/thumb.jpg" ;;
    "D-2026-실눈뜨기 1.jpg")                   echo "silnun/01.jpg" ;;

    *"NoKangaroos thb.jpg")                    echo "no-kangaroos/thumb.jpg" ;;
    *"NoKangaroos 1.jpg")                      echo "no-kangaroos/01.jpg" ;;

    *"Under Erasure.jpg")                      echo "under-erasure/01.jpg" ;;
  esac
}

ok=0
skip=0
echo ""
for f in "$SRC"/*; do
  [ -f "$f" ] || continue
  # 맥 파일명(분해된 한글)을 일반 한글로 맞춘 뒤 비교
  name=$(basename "$f" | iconv -f UTF-8-MAC -t UTF-8 2>/dev/null)
  [ -n "$name" ] || name=$(basename "$f")

  rel=$(target_for "$name")
  if [ -z "$rel" ]; then
    echo "  - 건너뜀: $name"
    skip=$((skip + 1))
    continue
  fi

  out="$DEST/$rel"
  mkdir -p "$(dirname "$out")"
  case "$rel" in
    *.jpg)
      w=$(sips -g pixelWidth "$f" 2>/dev/null | awk '/pixelWidth/{print $2}')
      h=$(sips -g pixelHeight "$f" 2>/dev/null | awk '/pixelHeight/{print $2}')
      args=(-s format jpeg -s formatOptions 82)
      [ -f "$SRGB" ] && args+=(-m "$SRGB")
      if [ "${w:-0}" -gt "$MAX" ] || [ "${h:-0}" -gt "$MAX" ]; then args+=(-Z "$MAX"); fi
      sips "${args[@]}" "$f" --out "$out" >/dev/null 2>&1 || cp "$f" "$out"
      ;;
    *)
      cp "$f" "$out"
      ;;
  esac
  size=$(du -h "$out" | cut -f1 | tr -d ' ')
  echo "  ✓ $name  →  design/$rel  ($size)"
  ok=$((ok + 1))
done

echo ""
echo "완료: ${ok}개 복사 (예상 32개), ${skip}개 건너뜀"
if [ "$ok" -lt 32 ]; then
  echo "32개보다 적으면 빠진 파일 이름을 확인해주세요."
fi
