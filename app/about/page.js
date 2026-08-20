import Link from 'next/link';

export default function About() {
  return (
    <>
      <div className="eyebrow">// About</div>
      <h1>저는 이런 사람입니다</h1>

      <p>
        컴퓨터공학을 전공하는 학생입니다. 자료구조, 운영체제 같은 전공 수업을 들으며
        기초를 쌓고 있고, 별개로 Flutter를 이용한 앱 개발을 취미 삼아 이어오고 있습니다.
      </p>
      <p>
        &lsquo;재미&rsquo;를 만드는 일에 관심이 많아서 게임 디자인, 창의적인 앱 아이디어를
        구체화하는 과정을 좋아합니다. 무언가를 배우면 Obsidian에 개념 단위로 정리해
        저만의 지식 베이스를 쌓아가는 것도 즐깁니다.
      </p>

      <div className="tag-list">
        <span className="tag-chip">Flutter</span>
        <span className="tag-chip">Dart</span>
        <span className="tag-chip">Java</span>
        <span className="tag-chip">게임 디자인</span>
        <span className="tag-chip">개인 지식 관리</span>
        <span className="tag-chip">Obsidian</span>
      </div>

      <hr className="section-divider" />

      <div className="eyebrow">// Now</div>
      <h2>요즘 하고 있는 일</h2>
      <p>
        국내 게임잼과 해커톤 일정을 조사하며 참가를 준비하고 있고, Flutter 앱 &lsquo;To-Do
        Quest&rsquo;의 기능을 하나씩 붙여나가는 중입니다. 자세한 진행 상황은{' '}
        <Link href="/log">로그 페이지</Link>에서 계속 업데이트합니다.
      </p>

      <hr className="section-divider" />

      <div className="eyebrow">// Elsewhere</div>
      <p>
        유튜브와 블로그에도 배운 것들을 기록하고 있습니다.{' '}
        <Link href="/links">전체 링크 보기 →</Link>
      </p>
    </>
  );
}
