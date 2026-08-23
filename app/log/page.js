import { logEntries } from '../../data/log';

export default function LogPage() {
  return (
    <>
      <div className="eyebrow">Log</div>
      <h1>지나온 여정</h1>

      <div className="log-list">
        {logEntries.map((entry, i) => (
          <div className="log-item" key={i}>
            <span className="log-item-date mono">{entry.date}</span>
            <p className="log-item-title">{entry.title}</p>
            <p className="log-item-desc">{entry.desc}</p>
          </div>
        ))}
      </div>
    </>
  );
}
