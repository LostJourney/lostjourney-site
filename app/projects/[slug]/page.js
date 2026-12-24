import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, getProject } from '../../../data/projects';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const project = getProject((await params).slug);
  return { title: project ? `${project.title} · LostJourney` : 'LostJourney' };
}

export default async function ProjectDetail({ params }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <>
      <Link href="/projects" className="back-link back-link-top mono">← 목록으로</Link>

      <div className="eyebrow">Project</div>
      <div className="project-head">
        <h1>{project.title}</h1>
        <span className="project-ver mono">{project.version}</span>
      </div>
      <div className="project-date-row">
        <span className="project-date mono">
          {project.year}{project.month && '.' + String(project.month).padStart(2, '0')}
        </span>
        <span className="status-badge mono">{project.status}</span>
      </div>

      {project.description.map((paragraph, i) => (
        <p className="project-desc" key={i}>{paragraph}</p>
      ))}

      {project.features && (
        <section className="game-features">
          <h2>주요 기능과 구현</h2>
          <div className="tag-list-sm">
            {project.tags.map(tag => <span key={tag} className="tag-chip">{tag}</span>)}
          </div>
          {project.features.map(([name, detail, repository]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p className="project-desc">{detail}</p>
              {repository && (
                <div className="project-links">
                  <a href={`https://poisonsnail.github.io/${repository}/`} aria-label={`${name} 게임 열기`}>게임 열기 →</a>
                  <a href={`https://github.com/poisonsnail/${repository}`} aria-label={`${name} GitHub 저장소`}>GitHub →</a>
                </div>
              )}
            </div>
          ))}
        </section>
      )}
      {project.gallery && (
        <section>
          <h2>게임 화면</h2>
          <div className="game-gallery">
            {project.gallery.map(([file, caption]) => (
              <figure key={file.src}>
                <a href={file.src}>
                  <Image sizes="(max-width: 600px) 90vw, 400px" src={file} alt={caption} />
                </a>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
      <div className="project-links">
        {project.links.map((link) => (
          <a key={link.label} href={link.href}>{link.label} →</a>
        ))}
      </div>
    </>
  );
}
