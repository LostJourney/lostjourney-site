import { projects } from '../data/projects';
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

      <div className="eyebrow">Game development</div>
      <h2>대표 게임</h2>

      {projects.filter(project => project.featured).map(({ year, title, description, slug }) => (
        <div className="log-entry" key={slug}>
          <div className="log-meta">
            <time className="log-date mono">{year}</time>
          </div>
          <p className="log-title"><Link href={`/projects/${slug}`}>{title}</Link></p>
          <p className="log-desc">{description[0]}</p>
        </div>
      ))}
      <p>
        <Link href="/log">지나온 여정 보기 →</Link>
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
