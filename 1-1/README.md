# YEONSEO Portfolio

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 제 저장소 목록을 불러와 Projects 섹션에 보여주며, 로딩 / 성공 / 에러 / 빈 상태를 각각 UI로 표현합니다.

## 배포 URL
https://yeontteo.github.io/저장소이름/  ← 배포 후 실제 주소로 바꾸기

## 사용 기술
- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition, keyframes)
- JavaScript ES6+ (DOM 조작, 이벤트, fetch, async/await, Intersection Observer, localStorage)
- Google Fonts (Noto Sans KR, Playfair Display)
- GitHub Pages

## 폴더 구조
```
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── theme-init.js   # 새로고침 시 다크 모드 깜빡임 방지 (head에서 먼저 실행)
│   └── main.js         # 모든 인터랙션 (defer로 연결)
└── images/
```

## 주요 기능
| 기능 | 설명 |
|---|---|
| 반응형 레이아웃 | 모바일 퍼스트, 브레이크포인트 768px(태블릿) / 1024px(데스크톱) |
| 햄버거 메뉴 | 768px 미만에서 표시, `classList.toggle('active')`로 열고 닫기 |
| 부드러운 스크롤 | 메뉴/버튼 클릭 시 `scrollIntoView({ behavior: 'smooth' })` |
| 헤더 배경 변경 | 스크롤 **60px** 이상에서 배경색과 그림자 적용 |
| 맨 위로 버튼 | 스크롤 **300px** 이상에서 표시 |
| 스크롤 애니메이션 | Intersection Observer, threshold **0.2** |
| 다크 모드 | 토글 + localStorage 저장, 저장값이 없으면 시스템 설정(`prefers-color-scheme`) 따름 |
| 폼 유효성 검사 | 필수값, 이메일 형식, 필드 아래 에러 메시지, 제출 성공 메시지 |
| GitHub API | 로딩(스피너) / 성공(카드) / 에러(메시지 + 다시 시도) / 빈 상태, 403 레이트 리밋 처리 |
| 보너스 | 언어별 필터, Hero 타이핑 효과, 시스템 다크 모드 감지 |

## 상태 → 렌더링 흐름
1. **다크 모드:** 버튼 클릭 → `theme` 변경 → `data-theme` 속성 변경 → CSS 변수 전체 교체
2. **GitHub API:** `fetchProjects()` → `projectState.status` 변경 → `renderProjects()`가 상태에 맞는 화면 출력
3. **폼 검증:** 입력 → `errors` 객체 변경 → 필드별 에러 메시지 표시/숨김
4. **필터:** 언어 버튼 클릭 → `projectState.filter` 변경 → 카드 목록 다시 그림

## 기준값
| 항목 | 값 |
|---|---|
| 헤더 배경 변경 | 60px |
| 맨 위로 버튼 표시 | 300px |
| Intersection Observer threshold | 0.2 |

`js/main.js` 맨 위 상수에서 바꿀 수 있습니다.

## 스크린샷
| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱](images/screenshot-desktop.png) | ![모바일](images/screenshot-mobile.png) | ![다크 모드](images/screenshot-dark.png) |

## 참고
- GitHub API는 인증 없이 시간당 60회까지 호출할 수 있습니다. 초과하면 에러 화면과 다시 시도 버튼이 나옵니다.
- Contact 폼은 실제로 전송되지 않고, 검증 후 성공 메시지만 표시합니다.
