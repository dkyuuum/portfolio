# 박규민 포트폴리오

https://dkyuuum.github.io/portfolio/

빌드 없이 동작하는 정적 사이트입니다. 이력서처럼 한 페이지에 모든 내용이 펼쳐져 있습니다.

- `index.html` — 모든 내용. 섹션 순서: 머리말 → 요약 수치 → 일하는 방식 → 경력 → 프로젝트 → 기술 → 학력·활동.
- 프로젝트 하나는 `<article class="proj" id="p-...">` 하나입니다. 순서대로
  - `roles`: 역할 칩
  - `key`: 핵심 한 문장 (파란 세로줄)
  - `points`: 핵심 3가지 박스 (`<b>키워드</b><span>설명</span>`)
  - `chips`: 기술 칩
  - `<details class="more">`: "자세히 보기"를 눌러야 펼쳐지는 상세 내용
- 각 프로젝트 `id`를 주소 끝에 붙이면 그 위치로 바로 이동합니다. 예: https://dkyuuum.github.io/portfolio/#p-jipbojang
- 외부 링크는 프로젝트 안 `<p class="proj-links">`에 `<a>`로 넣습니다.
- `style.css` — 색은 맨 위 `:root`에서 바꿀 수 있습니다 (`--accent`가 포인트 색). 브라우저에서 인쇄(⌘P)하면 PDF로도 깔끔하게 저장됩니다.
- `main.js` — 상단 메뉴 표시만 담당합니다.

수정 후 `git add . && git commit -m "update" && git push` 하면 1~2분 뒤 사이트에 반영됩니다.
로컬 확인: `python3 -m http.server 8000` 후 http://localhost:8000
