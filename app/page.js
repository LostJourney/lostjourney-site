import Link from 'next/link';

export default function Home() {
  return (
    <>
      <div className="eyebrow">HOME</div>
      <h1>안녕하세요! LostJourney입니다</h1>
      <p>
        주니어 게임 개발자 지망생입니다.<br />
        이 사이트는 제가 무엇을 만들고 있고, 무엇을 배우고 있는지 기록하는 공간입니다.
      </p>

      <hr className="section-divider" />

      <div className="eyebrow">Recent log</div>
      <h2>최근 작업 기록</h2>

      <div className="log-entry">
        <div className="log-meta">
          <span className="log-date mono">2026.08.20</span>
          <span className="badge added">추가</span>
        </div>
        <p className="log-title">개인 홈페이지를 Next.js로 다시 제작</p>
        <p className="log-desc">Tania Rascia, Lynn Fisher 사이트를 참고해 멀티 페이지 구조로 개편했습니다.</p>
      </div>

      <div className="log-entry">
        <div className="log-meta">
          <span className="log-date mono">2026.06.14</span>
          <span className="badge changed">기록</span>
        </div>
        <p className="log-title">강의노트 마이그레이션 (Notion → Obsidian)</p>
        <p className="log-desc">자료구조·운영체제 노트를 개념 단위로 재구성하고 위키링크로 연결했습니다.</p>
      </div>

      <p>
        <Link href="/log">전체 로그 보기 →</Link>
      </p>

      <hr className="section-divider" />

      <div className="eyebrow">Featured work</div>
      <h2>To-Do Quest</h2>
      <p className="project-desc">
        할 일 관리를 RPG 퀘스트로 바꾸는 Flutter 앱. 일간·주간·월간 퀘스트와 EXP·골드
        보상 시스템으로 할 일을 완료하는 과정 자체를 게임처럼 만듭니다.
      </p>
      <p>
        <Link href="/projects">작업물 더 보기 →</Link>
      </p>

      <hr className="section-divider" />

      <div className="eyebrow">Elsewhere</div>
      <p>
        <Link href="/links">유튜브 · 블로그 · 그 외 링크 모음 →</Link>
      </p>
    </>
  );
}
