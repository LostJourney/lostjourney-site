import Link from 'next/link';
import { logEntries } from '../../data/log';
import styles from './journey.module.css';

export const metadata = { title: '지나온 여정 | LostJourney' };

export default function LogPage() {
  return (
    <>
      <div className="eyebrow">Log</div>
      <h1>지나온 여정</h1>
      <ol className={styles.journey} role="list">
        {logEntries.map(({ date, title, desc, project }) => (
          <li data-journey-stop="" id={project} key={date + title}>
            <div className={styles.trail} aria-hidden="true">
              <span className={styles.path} />
              <span className={styles.node} />
              <span className={styles.steps} />
            </div>
            <div className={styles.entry}>
              <time className="mono" dateTime={date.replaceAll('.', '-')}>{date}</time>
              <h2>{project ? <Link href={`/projects/${project}`}>{title}</Link> : title}</h2>
              <p>{desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
