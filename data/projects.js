// 새 프로젝트를 추가하려면 이 배열에 객체 하나만 추가하면
// /projects 목록과 /projects/[slug] 상세 페이지에 자동으로 반영됩니다.
//
// slug        : URL에 쓰일 고유 값 (영문 소문자 + 하이픈, 공백 금지)
// title       : 프로젝트 이름
// year        : 제작 시작 연도 (숫자, 예: 2026)
// month       : 제작 시작 월 (숫자 1~12, 예: 3)
// status      : 개발 상태 문구 (예: '개발 중', '완료', '보류', '계획 중')
// version     : 버전 문구 (예: 'v0.3.0') — 상세 페이지에만 표시
// tags        : 카드에 보여줄 태그 배열. 종류(앱/웹/게임 등), 플랫폼, 제작 엔진,
//               사용 언어 등 자유롭게 섞어서 넣으면 됩니다.
// screenshots : 상세 페이지 상단에 스토어 미리보기처럼 보여줄 이미지 URL 배열.
//               이미지 링크(또는 /public 폴더 기준 경로)를 순서대로 넣으면 됩니다.
//               비워두면(빈 배열) 이 영역은 아예 표시되지 않습니다.
// description : 상세 페이지 본문 문단 배열 (문단마다 문자열 하나)
// links       : [{ label, href }] 형태의 링크 배열 (깃허브, 상품 페이지, 제작 일지 등)

// 실제 스크린샷을 준비하기 전, screenshots 배열 자리에 어떤 이미지가 들어갈지
// 미리 보여주는 회색 예시 박스입니다. 실제 이미지 URL로 교체하면 사라집니다.
function placeholderImage(label) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='360' height='780'>
    <rect width='100%' height='100%' fill='#E7E3D8'/>
    <text x='50%' y='50%' font-family='sans-serif' font-size='26' fill='#8A8C82' text-anchor='middle' dominant-baseline='middle'>${label}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const projects = [
  {
    slug: 'todo-quest',
    title: 'To-Do Quest',
    year: 2026,
    month: 3,
    status: '개발 중',
    version: 'v0.3.0',
    tags: ['앱', 'Flutter', 'Android · iOS', 'Dart'],
    screenshots: [
      // 'https://example.com/screenshot-1.png',
      // '/screenshots/todo-quest-1.png',
    ],
    description: [
      '할 일 관리를 RPG 퀘스트로 바꾸는 Flutter 앱입니다. 일간·주간·월간 퀘스트, EXP·골드 보상, 장비와 상점 시스템을 통해 할 일을 완료하는 과정 자체를 게임처럼 만드는 것을 목표로 합니다.',
    ],
    links: [
      { label: '깃허브', href: '#' },
      { label: '제작 일지', href: '/log' },
    ],
  },
  {
    // 예시 항목입니다. slug, title, description 등을 실제 프로젝트로 교체하세요.
    slug: 'example-project',
    title: '여기에 두 번째 프로젝트 이름',
    year: 2026,
    month: 1,
    status: '예시',
    version: 'v1.0.0',
    tags: ['웹', '기술 태그', '기술 태그'],
    screenshots: [placeholderImage('예시 이미지')],
    description: [
      '완성한 다른 작업물의 설명을 이 자리에 넣으세요. 어떤 문제를 풀었고 무엇을 사용했는지 간결하게 적으면 충분합니다.',
      '필요하다면 이렇게 문단을 더 추가할 수 있습니다.',
    ],
    links: [
      { label: '깃허브', href: '#' },
      { label: '상품 페이지', href: '#' },
      { label: '제작 일지', href: '#' },
    ],
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
