import Image from 'next/image';
import Link from 'next/link';
import profile from '../resources/profile.png';
import { projects } from '../data/projects';
import { logEntries } from '../data/log';

function Postcard({ slug }) {
  const farm = slug === 'healing-farm';
  const quiz = slug === 'word-quiz';
  return (
    <svg viewBox="0 0 240 118" aria-hidden="true">
      <rect width="240" height="118" fill={farm ? '#ffdeb0' : quiz ? '#c9d9f6' : '#bdece7'} />
      <circle cx="183" cy="36" r="21" fill="#fff6ce"/>
      <path fill="#fff" opacity=".64" d="M12 37q2-11 15-10a16 16 0 0131 3q14-1 16 7zM160 52q4-9 17-7a14 14 0 0127 0q15-1 19 7z"/>
      <path fill={quiz ? '#899ccc' : '#88b59f'} d="M0 78Q43 40 112 80T240 61V118H0Z"/>
      <path fill={farm ? '#baca78' : quiz ? '#667eac' : '#51aca3'} d="M0 91Q88 103 145 80T240 86V118H0Z"/>
      <ellipse cx="120" cy="98" rx="60" ry="6" fill="#26465b" opacity=".19"/>
      {farm ? <>
        <path stroke="#995935" strokeWidth="10" d="M117 96V48"/>
        <path fill="#51855b" d="M100 72a23 23 0 01-8-45 28 28 0 0154 5 21 21 0 01-4 40Z"/>
        {[[97,46],[120,26],[137,54],[115,61],[151,91]].map(([cx,cy]) => <circle key={cx} cx={cx} cy={cy} r="7" fill="#ef6340" stroke="#ffc482"/>)}
      </> : quiz ? <>
        <rect x="79" y="17" width="82" height="51" rx="8" fill="#304970" stroke="#fff" strokeWidth="4"/>
        <text x="120" y="52" textAnchor="middle" fontSize="28" fontWeight="bold" fill="white">Aa</text>
        <g stroke="white" strokeWidth="3" strokeLinejoin="round">
          <path fill="#37aaa9" d="M77 78h37v20H63Z"/>
          <path fill="#ef9671" d="M163 78h-37v20h51Z"/>
        </g>
      </> : <>
        {['#e7a14f','#3187a8','#5a9970'].map((fill,i) => <g key={fill} transform={`translate(${62+i*41} 54)`} fill={fill}>
          <path d="M2 6h30l-3 38H5Z"/><rect width="34" height="7" rx="2" stroke="white"/>
          <path stroke="white" strokeWidth="3" d="M10 19h14"/>
        </g>)}
        <path d="M120 45Q96 40 99 21Q119 21 120 45Q122 17 143 16Q142 39 120 45" fill="#368569"/>
      </>}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="welcome">
        <div className="eyebrow">Game developer portfolio</div>
        <h1>LostJourney</h1>
        <p>게임 개발자를 꿈꾸며, 배우고 만든 것들을 기록합니다.</p>
        <Link href="#work">대표작 보기 <span aria-hidden="true">↓</span></Link>
      </header>

      <div className="route">
        <section>
          <div className="eyebrow">About me</div>
          <div className="traveler">
            <Image src={profile} width={96} height={96} alt="" />
            <div>
              <h2>안녕하세요, 최민기입니다.</h2>
              <p>어릴 때 닌텐도 게임을 즐기다 직접 게임을 만들고 싶어졌습니다. 발판을 밟아 답을 고르는 영단어 퀴즈와 농장을 산책하는 힐링팜을 만들었고, 지금은 컴퓨터공학을 공부하고 있습니다.</p>
              <Link href="/about">자기소개 더 보기 →</Link>
            </div>
          </div>
        </section>
        <section id="work">
          <div className="eyebrow">Projects</div>
          <div className="section-title"><h2>대표 게임</h2><Link href="/projects">전체 프로젝트 →</Link></div>
          <div className="postcards">
            {projects.filter(p => p.featured).map(({slug,title,summary}) => (
              <Link key={slug} href={`/projects/${slug}`}>
                <Postcard slug={slug} />
                <h3>{title}</h3>
                <p>{summary}</p>
              </Link>
            ))}
          </div>
        </section>
        <section>
          <div className="eyebrow">Log</div>
          <div className="section-title"><h2>지나온 여정</h2><Link href="/log">전체 연혁 →</Link></div>
          {logEntries.slice(0,3).map(({date,title}) => (
            <div className="milestone" key={date+title}>
              <time className="mono" dateTime={date.replaceAll('.', '-')}>{date}</time>{title}
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
