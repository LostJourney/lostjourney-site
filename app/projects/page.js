import Link from 'next/link';
import { projects } from '../../data/projects';

export default function Projects() {
  return (
    <>
      <div className="eyebrow">// Projects</div>
      <h1>작업물</h1>
      <p>완성했거나 진행 중인 프로젝트들입니다. 카드를 클릭해 자세히 확인할 수 있습니다.</p>

      <div className="project-grid">
        {projects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="project-card">
            <span className="project-year mono">{project.year}</span>
            <h3>{project.title}</h3>
            <span className="status-badge mono">{project.status}</span>
            <div className="tag-list-sm">
              {project.tags.map((tag) => (
                <span className="tag-chip" key={tag}>{tag}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
