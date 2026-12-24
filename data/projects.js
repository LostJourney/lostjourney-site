import space from '../public/projects/zep/space.png';
import fishing_start from '../public/projects/zep/fishing-start.png';
import fishing from '../public/projects/zep/fishing.png';
import sorting_start from '../public/projects/zep/sorting-start.png';
import sorting from '../public/projects/zep/sorting.png';
import action22 from '../public/projects/action/22.jpg';
import action140 from '../public/projects/action/140.jpg';
import action290 from '../public/projects/action/290.jpg';

export const projects = [
  {
    slug: 'healing-farm', title: '힐링팜', year: 2023, month: 10,
    summary: '사과를 수확하고 꽃길을 걷는 1인칭 농장 체험 게임입니다. 2023 국제농업박람회를 위해 만들었습니다.',
    featured: true,
    status: '2023 국제농업박람회 외주',
    tags: ['Unity 2021.3', 'C#', 'WebGL'],
    description: ['2023 국제농업박람회를 위해 제작한 1인칭 농장 체험 게임입니다. 농장을 돌아다니며 사과를 수확하고, 음악을 들으며 차를 마시거나 꽃길을 산책할 수 있습니다. Unity Play에는 HealingGame이라는 이름으로 공개했습니다.'],
    features: [
      ['농장 탐색', '키보드 입력을 CharacterController의 이동으로 변환하고 마우스로 시선을 돌립니다. 체험 구역에 들어가면 F 키로 활동을 시작할 수 있습니다.'],
      ['사과 수확', '호스를 들고 내려놓는 동작과 열매를 수확하는 과정을 나눴습니다. 사과를 따면 나무에서 열매가 사라지고 수확한 사과가 화면에 하나씩 표시됩니다.'],
      ['찻자리와 꽃길', '선택한 차에 맞춰 잔 속 재질의 색을 바꿉니다. 꽃 설명이나 음악 선택 화면을 열 때는 캐릭터 이동을 멈추고 커서 잠금을 풀어 메뉴를 조작할 수 있게 했습니다.'],
    ],
    links: [
      { label: 'Unity Play에서 게임 열기', href: 'https://play.unity.com/en/games/a81fc074-1e89-4a22-9258-dc6e2a655f41/healinggame' },
      { label: '박람회 현장 사진 · 뉴스1', href: 'https://n.news.naver.com/article/421/0007106045?lfrom=kakao' },
    ],
  },
  {
    slug: 'word-quiz', title: '스마트보드 영단어 퀴즈', year: 2023, month: 7,
    summary: '스마트보드의 왼쪽과 오른쪽을 밟아 영어 단어의 뜻을 맞히는 체험형 퀴즈입니다.',
    featured: true,
    status: '체험형 학습 게임',
    tags: ['Unreal Engine 4.27', 'Blueprint', 'UMG'],
    description: [
      '화면에 영단어가 나오면 두 보기 중 정답이 있는 쪽의 스마트보드를 밟습니다. 압력 스위치로 답을 입력하고, 맞힌 결과를 점수로 확인하는 퀴즈입니다.',
      '저는 퀴즈 게임 개발을 맡았습니다. 인하대학교 교수님이 제공한 AI를 활용하고, 압력 발판을 별도로 제작하는 하드웨어 담당자와 협업해 발판의 좌우 입력을 게임의 답안 선택에 연결했습니다.',
      '플래닛메타는 2023년 10월 서울 코엑스에서 열린 코리아 메타버스 페스티벌(KMF 2023)에서 이 게임을 포함한 XR 교육 시스템을 선보였습니다.',
    ],
    features: [
      ['압력 입력 확인', '좌우 입력을 구분하고 압력이 최소 기준을 넘었는지 확인하는 화면을 만들었습니다. 퀴즈 화면에는 왼쪽과 오른쪽에 각각 보기를 배치했습니다.'],
      ['단어 데이터 관리', '영단어와 한국어 뜻, 품사, 등급, 보기 정보를 CSV로 정리했습니다. 블루프린트에서 데이터 테이블의 행을 읽어 문제에 사용할 단어를 가져옵니다.'],
      ['챕터와 결과 표시', '챕터 선택과 퀴즈 진행 화면을 분리했습니다. UMG 위젯으로 시간과 점수를 표시하고 정답과 오답에 따라 다른 피드백을 보여 줍니다.'],
    ],
    links: [
      { label: '영단어 게임 체험 사진 · 동아일보', href: 'https://www.donga.com/news/Economy/article/all/20231017/121709783/1' },
      { label: '전시와 지원 사업 · 빅터뉴스', href: 'https://www.bigtanews.co.kr/article/view/big202310160020' },
    ],
  },
  {
    slug: 'zep-recycling', title: 'ZEP 환경교육 미니게임', year: 2022, month: 12,
    summary: '쓰레기를 낚고 알맞은 분리수거함을 고르는 두 편의 환경교육 게임입니다. ZEP 체험관에서 즐길 수 있습니다.',
    featured: true,
    status: '첫 실무 프로젝트',
    tags: ['Unity', 'C#', 'WebGL', 'ZEP'],
    description: ['대구광역시유아교육진흥원의 ZEP 체험 공간에서 플레이하는 환경교육 미니게임 두 편을 제작했습니다. Unity 게임을 WebGL로 빌드해 GitHub Pages에 올렸습니다.'],
    gallery: [
      [space, 'ZEP 체험관 안에 나란히 배치된 쓰레기 낚기와 분리배출 체험 공간'],
      [fishing_start, '지구를 살려라 · 시작 화면'],
      [fishing, '낚싯대로 물 위의 쓰레기 수거'],
      [sorting_start, '우리는 지구환경 지킴이! · 시작 화면'],
      [sorting, '쓰레기의 재질에 맞는 수거함 선택'],
    ],
    features: [
      ['지구를 살려라', '마우스를 움직이면 낚싯대가 따라옵니다. 클릭한 화면 좌표를 게임 안의 좌표로 바꾸고 Physics2D.Raycast로 어떤 쓰레기를 낚았는지 판정합니다.', 'GarbageCollector1226'],
      ['우리는 지구환경 지킴이!', '무작위 순서로 나오는 쓰레기를 보고 종이, 플라스틱, 캔, 비닐 중 알맞은 수거함을 고릅니다. 선택 결과를 화면과 효과음으로 알려 줍니다.', 'GarbageSeparater1226'],
    ],
    links: [{ label: 'ZEP 체험관 방문', href: 'https://zep.us/play/2mMeRn' }],
  },
  {
    slug: 'blueprint-action', title: '블루프린트 3D 액션 RPG', year: 2023,
    status: 'SGA 포트폴리오',
    tags: ['Unreal Engine 4.27', 'Blueprint', 'Behavior Tree'],
    description: ['서울게임아카데미에서 블루프린트로 만든 3인칭 액션 게임입니다. 해안가에서 필드 몬스터와 싸우며 레벨을 올린 뒤 절벽 위에서 보스와 맞섭니다.'],
    features: [
      ['검술과 스킬', '공중 공격과 지상 연속 공격에 애니메이션 몽타주를 사용했습니다. 원거리 스킬은 블루프린트의 투사체 이동 컴포넌트로 구현했습니다.'],
      ['몬스터 행동', '비헤이비어 트리로 순찰과 추적, 공격을 나눴습니다. 보스는 전투 구역에 들어가거나 시야에 포착된 플레이어를 상대로 화염구와 범위 공격을 사용합니다.'],
      ['성장과 전투 정보', '레벨이 오르면 공격력과 최대 마나가 증가합니다. 미니맵에 주변 적의 위치를 표시하고, 가까워진 적의 머리 위에는 체력 바를 띄웠습니다.'],
    ],
    gallery: [
      [action22, '00:22 · 해안가 필드 전투'],
      [action140, '02:20 · 투사체 스킬'],
      [action290, '04:50 · 절벽 위 보스전'],
    ],
    links: [],
  },
  {
    slug: 'isaac-study', title: '아이작의 번제 모작', year: 2022,
    status: 'SGA 포트폴리오',
    tags: ['C++', 'DirectX 11', 'WinAPI', 'FMOD'],
    description: ['서울게임아카데미에서 C++과 DirectX 11로 만든 2D 게임 모작입니다. 방을 옮겨 다니며 적의 공격을 피하고 눈물 투사체를 쏘는 원작의 전투를 구현했습니다.'],
    features: [
      ['방 배치와 전환', '스테이지와 방 정보를 분리하고 방을 무작위로 배치하는 로직을 작성했습니다. 방마다 충돌 영역을 만들고 이동할 때 현재 방 정보를 갱신합니다.'],
      ['전투와 보스', '플레이어의 이동과 공격, 눈물 투사체, 피격 시 체력 처리를 구현했습니다. 보스 몬스트로의 행동과 화면 출력은 별도 함수로 관리했습니다.'],
      ['화면과 소리', 'DirectX 11로 텍스처와 애니메이션을 표시하고 FMOD로 소리를 재생했습니다.'],
    ],
    links: [],
  },
  {
    slug: 'convenience-pos', title: '편의점 POS', year: 2026, month: 12,
    status: '객체지향언어실습 · 4인 팀 / 팀장',
    tags: ['Java 11', 'Swing', 'JDBC', 'MySQL'],
    description: [
      '편의점 직원이 상품을 조회하고 결제와 환불을 처리하는 PC용 프로그램입니다. 네 명이 함께 개발했고, 저는 팀장으로 역할과 일정을 조율하고 GitHub 저장소를 관리했습니다.',
      'GitHub가 처음인 팀원도 작업을 시작할 수 있도록 Eclipse에서 프로젝트를 받아 변경 사항을 올리는 과정을 안내서로 정리했습니다. 디스코드에 매주 진행 상황을 공유하고, 여러 화면에서 함께 쓰는 파일은 팀장에게 변경을 요청하도록 규칙을 정했습니다.',
      '저는 메인 화면과 결제 화면을 개발하고, 팀원들이 만든 화면을 하나의 프로그램으로 통합했습니다. MySQL 테이블 12개를 설계하고 테이블 생성과 초기 데이터 입력을 위한 SQL 스크립트도 작성했습니다.',
    ],
    features: [
      ['화면 통합', 'Swing의 CardLayout으로 한 창에서 여러 화면을 전환합니다. 공통 클래스인 BaseForm에 메인 화면으로 이동하거나 이전 화면으로 돌아가는 동작을 구현해 각 화면에서 재사용했습니다.'],
      ['복합 결제', '현금·카드·쿠폰별 금액을 입력하면 남은 금액과 거스름돈을 계산합니다. 영수증을 저장할 때도 MySQL의 CHECK 제약 조건으로 세 금액의 합이 총결제금액과 일치하는지 확인합니다.'],
      ['소비기한별 재고 관리', '같은 상품도 소비기한에 따라 재고를 나눠 저장합니다. 결제할 때는 기한이 지난 재고를 제외하고 소비기한이 가까운 순서로 차감합니다.'],
      ['결제 실패 시 복구', '영수증과 주문 상세 내역 저장, 재고 차감을 하나의 JDBC 트랜잭션으로 묶었습니다. 처리 도중 오류가 나면 앞선 변경도 함께 되돌려 결제 기록과 재고가 어긋나지 않게 했습니다.'],
    ],
    links: [],
  },
  {
    slug: 'culturefit', title: '컬쳐핏 · CultureFit', year: 2026, month: 6,
    status: '창업캡스톤디자인 · 4인 팀',
    tags: ['UX/UI', 'HTML', 'CSS', 'JavaScript', 'localStorage'],
    description: [
      '동네의 작은 행사를 찾고 방문 계획까지 세울 수 있는 웹 프로토타입입니다. 명지전문대학 창업캡스톤디자인 수업에서 네 전공의 학생이 모여 만든 팀 ‘에너자이조’의 프로젝트입니다.',
      '산업체 멘토링을 계기로 팀에서 구글 설문을 진행했습니다. 응답자 36명 중 25명(69.4%)이 최근 1년간 지역 축제에 참여하지 않았다고 답했습니다. 행사 정보와 교통 정보를 찾기 어렵다는 의견을 반영해, 행사 소개와 찾아가는 방법을 한 화면에 모았습니다.',
      '저는 UX/UI 디자인과 웹 개발에 참여했습니다. 웹사이트의 기본 구조를 만들고 메인 화면의 디자인과 지도 표시를 다듬었습니다.',
    ],
    features: [
      ['행사 탐색과 방문 준비', '관심사별로 행사를 찾고 마음에 드는 행사를 찜할 수 있습니다. 상세 화면에서는 일정과 장소, 교통편, 주차 정보와 주변 상권을 탭으로 나눠 보여줍니다.'],
      ['주최자 등록과 관리자 승인', '주최자가 행사를 등록하면 관리자가 검토하고 승인한 뒤 목록에 공개하는 흐름을 구현했습니다. 등록 정보와 찜 목록은 같은 브라우저의 로컬 저장소에 보관됩니다.'],
      ['추천 화면 시연', '승인된 행사 데이터를 이용해 추천 화면을 구성했습니다. 개인화 AI 모델과 서버 연동은 향후 과제로 남겼습니다.'],
    ],
    links: [{ label: '컬쳐핏에서 행사 둘러보기', href: 'https://lostjourney.github.io/culturefit/' }],
  },
  {
    slug: 'lostjourney-wiki', title: 'LostJourneyWIKI', year: 2026,
    status: 'UI/UX 수업 · 인터랙티브 위키',
    tags: ['HTML', 'CSS', 'JavaScript'],
    description: ['Notion, Color Hunt 등 여섯 웹사이트를 소개하는 위키입니다. 방문자가 각 서비스의 특징을 직접 조작해 볼 수 있도록 소개 페이지마다 다른 상호작용을 설계했습니다.'],
    features: [
      ['Notion의 블록 조립', '기능별 블록을 캔버스로 끌어다 놓으며 페이지를 구성하는 방식을 체험할 수 있습니다.'],
      ['Color Hunt의 색상 탐색', '움직이는 양을 클릭하면 해당 색상 팔레트가 펼쳐집니다.'],
    ],
    links: [{ label: 'LostJourneyWIKI 둘러보기', href: 'https://cmk2180.dothome.co.kr/' }],
  },
  {
    slug: 'todo-quest',
    title: 'To-Do Quest',
    year: 2026,
    month: 3,
    status: '개발 중',
    version: 'v0.3.0',
    tags: ['앱', 'Flutter', 'Android · iOS', 'Dart'],
    description: [
      '할 일 관리를 RPG 퀘스트로 바꾸는 Flutter 앱입니다. 일간·주간·월간 퀘스트, EXP·골드 보상, 장비와 상점 시스템을 통해 할 일을 완료하는 과정 자체를 게임처럼 만드는 것을 목표로 합니다.',
    ],
    links: [
      { label: '제작 일지', href: '/log' },
    ],
  },
];

export function getProject(slug) {
  return projects.find((p) => p.slug === slug);
}
