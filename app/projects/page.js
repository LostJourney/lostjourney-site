import Link from 'next/link';
import { projects } from '../../data/projects';
import ProjectList from './ProjectList';

export default function Projects() {
  return (
    <>
      <div className="eyebrow">Projects</div>
      <ProjectList items={projects.map((project) => ({
        year: project.year,
        month: project.month,
        card: (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="project-card">
            <span className="project-year mono">
              {project.year}{project.month && '.' + String(project.month).padStart(2, '0')}
            </span>
            <h3>{project.title}</h3>
            <span className="status-badge mono">{project.status}</span>
            <div className="tag-list-sm">
              {project.tags.map((tag) => (
                <span className="tag-chip" key={tag}>{tag}</span>
              ))}
            </div>
          </Link>
        ),
      }))} />
    </>
  );
}
