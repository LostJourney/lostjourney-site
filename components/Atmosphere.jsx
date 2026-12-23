import styles from './Atmosphere.module.css';

// Coordinates match the original 3:1 paintings on a 600 × 200 canvas.
function Dust({ sand = false }) {
  return Array.from({ length: sand ? 32 : 18 }, (_, i) => (
    <circle key={i} className={sand ? styles.sand : styles.mote}
      cx={sand ? (i * 83) % 530 : 250 + (i * 79) % 340}
      cy={sand ? 110 + (i * 17) % 52 : 66 + (i * 31) % 115}
      r={0.48 + (i % 4) * 0.22}
      style={{ animationDelay: `-${i * 1.73}s`, animationDuration: `${(sand ? 4 : 7) + i % 5}s` }} />
  ));
}

function Campfire() {
  return (
    <>
      <ellipse className={styles.fire} cx="422" cy="122" rx="10" ry="8" fill="#ff9919" />
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={418 + i} cy={124 - i % 3} r={0.55 + (i % 3) * 0.2}
          className={styles.ember}
          style={{ animationDelay: `-${i * 0.47}s`, animationDuration: `${1.6 + (i % 4) * 0.35}s` }} />
      ))}
    </>
  );
}

function Islands() {
  return (
    <>
      {[[190, 111], [439, 110], [366, 85]].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path className={styles.water} d="M0 0v29 M2 2v25" style={{ animationDelay: `-${i * 0.4}s` }} />
          <ellipse className={styles.mist} cy="29" rx="20" ry="6" style={{ animationDelay: `-${i * 3}s` }} />
        </g>
      ))}
    </>
  );
}

function Night() {
  return (
    <>
      {[[224,95],[266,84],[301,99],[337,88],[376,100],[175,76],[410,61],[519,80]].map(([x,y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path className={styles.star} style={{ animationDelay: `-${i * 0.83}s` }}
            d="M0 -5L.8 -.8 4 0 .8 .8 0 5 -.8 .8 -4 0 -.8 -.8Z" />
        </g>
      ))}
      <defs>
        <linearGradient id="meteor" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="48" y2="-18">
          <stop stopColor="white" /><stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className={styles.meteor} d="M0 0L48 -18" stroke="url(#meteor)" />
    </>
  );
}

export default function Atmosphere({ section }) {
  return (
    <svg viewBox="0 0 600 200" className={styles.layer} fill="#fff9cd">
      {section === 'about' ? <Campfire /> :
        section === 'projects' ? <Islands /> :
        section === 'links' ? <Night /> :
        section === 'log' ? <Dust sand /> : <Dust />}
    </svg>
  );
}
