import Link from 'next/link';

export default function About() {
  return (
    <>
      <div className="eyebrow">About</div>
      <h1>제가 누구냐면...</h1>

      <p>
        어린시절 닌텐도 게임을 접한뒤 게임을 만드는 일에 관심을 갖게 되어 게임 개발자를 꿈 꾸게 되었습니다.
        게임 개발자가 되기 위해 게임 학원에 다니며 directX와 Unreal Engine을 공부했고, Unity를 독학하여 프로젝트도 진행했습니다. 
        이후에는 Flutter를 독학하며 앱 개발에도 관심을 갖게 되었습니다.
        기초 컴뷰터공학 지식이 부족하다고 느껴 전문대학교에서 컴퓨터공학을 전공하며 자료구조, 운영체제, 알고리즘, 데이터베이스, 네트워크 등 기초 지식을 쌓고 있습니다.
      </p>
      <p style={{ color : 'grey' }}>
        보유 기술
      </p>  

      <div className="tag-list">
        <span className="tag-chip">C</span>
        <span className="tag-chip">C++</span>
        <span className="tag-chip">Java</span>
        <span className="tag-chip">Dart</span>
        <span className="tag-chip">Unity</span>
        <span className="tag-chip">Unreal Engine</span>
        <span className="tag-chip">Flutter</span>
        <span className="tag-chip">DirectX</span>
      </div>

      <hr className="section-divider" />

      <div className="eyebrow">Now</div>
      <h2>요즘 하고 있는 일</h2>
      <p>
        국내 게임잼과 해커톤 일정을 조사하며 참가를 준비하고 있고, Flutter 앱 &lsquo;To-Do
        Quest&rsquo;의 기능을 하나씩 붙여나가는 중입니다. 자세한 진행 상황은{' '}
        <Link href="/log">로그 페이지</Link>에서 계속 업데이트합니다.
      </p>

      <hr className="section-divider" />

      <div className="eyebrow">Elsewhere</div>
      <p>
        유튜브와 블로그에도 배운 것들을 기록하고 있습니다.{' '}
        <Link href="/links">전체 링크 보기 →</Link>
      </p>
    </>
  );
}
