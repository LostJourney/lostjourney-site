# LostJourney — 개인 홈페이지 (Next.js)

Tania Rascia, Lynn Fisher 스타일을 참고해 만든 멀티 페이지 개인 홈페이지입니다.
전체 페이지 구조: Home / About / Projects / Log / Links

## 1. VS Code에서 실행하기

1. 이 폴더를 통째로 컴퓨터에 저장한 뒤 VS Code로 엽니다. (`code lostjourney-site`)
2. 터미널에서 의존성 설치:
   ```
   npm install
   ```
3. 개발 서버 실행:
   ```
   npm run dev
   ```
4. 브라우저에서 http://localhost:3000 접속

파일을 수정하고 저장하면 브라우저가 자동으로 새로고침됩니다.

## 2. 내용 채우기 (직접 수정할 파일)

- `app/page.js` — 홈 화면 소개 문구, 최근 로그 미리보기
- `app/about/page.js` — 자기소개, 관심사 태그, "요즘 하는 일"
- `app/projects/page.js` — 프로젝트 카드 (`href="#"` 를 실제 저장소/데모 링크로 교체)
- `app/log/page.js` — 활동 기록 (날짜순, "예시" 항목을 실제 이력으로 교체)
- `app/links/page.js` — 유튜브/블로그/깃허브/이메일 링크 (`href="#"` 교체)
- `components/Nav.jsx` — 사이드바 메뉴, 사이트 이름
- `app/globals.css` — 색상·폰트 등 디자인 값 (`:root` 안의 CSS 변수)

## 3. 배포하기 (Vercel 추천)

1. GitHub에 새 저장소를 만들고 이 폴더를 push합니다.
   ```
   git init
   git add .
   git commit -m "init"
   git branch -M main
   git remote add origin <내 GitHub 저장소 주소>
   git push -u origin main
   ```
2. https://vercel.com 에 GitHub 계정으로 로그인 → "Add New Project" → 방금 만든 저장소 선택 → Deploy
   설정 변경 없이 그대로 배포하면 됩니다 (Next.js는 Vercel이 자동으로 인식합니다).
3. 이후에는 `main` 브랜치에 push할 때마다 자동으로 재배포됩니다.
4. 커스텀 도메인을 쓰고 싶다면 Vercel 프로젝트의 Settings → Domains에서 연결할 수 있습니다.

## 디자인 메모

- 폰트: 한글 본문/제목은 Pretendard, 라벨·날짜·태그류는 JetBrains Mono
- 톤: 소프트웨어 릴리즈 노트(체인지로그)처럼 활동을 기록하는 컨셉
  - `추가` (초록) / `변경` (황토) / `기록` (파랑) 배지로 구분
- 내비게이션은 번호가 매겨진 리스트 형태로, 데스크톱은 왼쪽 고정 사이드바, 모바일은 상단 바로 전환됩니다.
