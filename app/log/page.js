export default function LogPage() {
  return (
    <>
      <div className="eyebrow">// Log</div>
      <h1>지나온 여정</h1>
      <p>
        소프트웨어 릴리즈 노트처럼, 배우고 만든 것들을 시간 순으로 기록합니다.
        <span className="badge added" style={{ marginLeft: 8 }}>추가</span>{' '}
        <span className="badge changed">변경</span>{' '}
        <span className="badge note">기록</span>
      </p>

      <hr className="section-divider" />

      <div className="log-entry">
        <div className="log-meta">
          <span className="log-date mono">2026.08.20</span>
          <span className="badge added">추가</span>
        </div>
        <p className="log-title">개인 홈페이지를 Next.js 멀티 페이지로 개편</p>
        <p className="log-desc">기존 원페이지 구성을 홈/About/Projects/Log/Links 다섯 페이지로 나눴습니다.</p>
      </div>

      <div className="log-entry">
        <div className="log-meta">
          <span className="log-date mono">2026.06.14</span>
          <span className="badge note">기록</span>
        </div>
        <p className="log-title">강의노트 마이그레이션 (Notion → Obsidian)</p>
        <p className="log-desc">자료구조, 운영체제 수업 노트를 개념 단위로 재구성하고 위키링크로 연결한 지식 베이스를 구축했습니다.</p>
      </div>

      <div className="log-entry">
        <div className="log-meta">
          <span className="log-date mono">2026.03.02</span>
          <span className="badge changed">변경</span>
        </div>
        <p className="log-title">게임잼 · 해커톤 리서치 시작</p>
        <p className="log-desc">국내 게임잼 및 개발자 행사를 조사하며 참가를 준비하고 있습니다.</p>
      </div>

      <div className="log-entry">
        <div className="log-meta">
          <span className="log-date mono">예시</span>
          <span className="badge note">기록</span>
        </div>
        <p className="log-title">이 항목을 실제 활동으로 교체하세요</p>
        <p className="log-desc">수상 내역, 발표, 스터디, 대외활동 등 자신만의 이력을 계속 추가해보세요.</p>
      </div>
    </>
  );
}
