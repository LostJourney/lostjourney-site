export default function Projects() {
  return (
    <>
      <div className="eyebrow">// Projects</div>
      <h1>작업한 결과물</h1>
      <p>완성했거나 진행 중인 프로젝트들입니다.</p>

      <div className="project">
        <div className="project-head">
          <h3>To-Do Quest</h3>
          <span className="project-ver mono">v0.3.0 · 개발 중</span>
        </div>
        <p className="project-desc">
          할 일 관리를 RPG 퀘스트로 바꾸는 Flutter 앱입니다. 일간·주간·월간 퀘스트,
          EXP·골드 보상, 장비와 상점 시스템을 통해 할 일을 완료하는 과정 자체를
          게임처럼 만드는 것을 목표로 합니다.
        </p>
        <p className="stack-list">Flutter · Dart · shared_preferences</p>
        <div className="project-links">
          <a href="#">저장소 →</a>
          <a href="#">데모 →</a>
        </div>
      </div>

      <div className="project">
        <div className="project-head">
          <h3>여기에 두 번째 프로젝트 이름</h3>
          <span className="project-ver mono">v1.0.0 · 예시</span>
        </div>
        <p className="project-desc">
          완성한 다른 작업물의 한두 문장 설명을 이 자리에 넣으세요. 어떤 문제를
          풀었고 무엇을 사용했는지 간결하게 적으면 충분합니다.
        </p>
        <p className="stack-list">기술 태그 · 기술 태그</p>
        <div className="project-links">
          <a href="#">저장소 →</a>
          <a href="#">데모 →</a>
        </div>
      </div>
    </>
  );
}
