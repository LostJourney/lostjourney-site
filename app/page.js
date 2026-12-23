import { projects } from '../data/projects';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <header className="welcome">
        <div className="eyebrow">Game developer portfolio</div>
        <h1>LostJourney</h1>
        <p>게임 개발자를 꿈꾸며, 배우고 만든 것들을 기록합니다.</p>
        <Link href="/about">자기소개 보기 <span aria-hidden="true">→</span></Link>
      </header>

      <div className="section-title">
        <h2>대표 게임</h2>
        <Link href="/projects">전체 작업물 →</Link>
      </div>

      {projects.filter(project => project.featured).map(({ year, title, summary, slug }) => (
        <Link className="game-row" key={slug} href={`/projects/${slug}`}>
          <time className="mono">{year}</time>
          <div><h3>{title}</h3><p>{summary}</p></div>
          <span aria-hidden="true">↗</span>
        </Link>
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
