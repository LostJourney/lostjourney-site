export default function LinksPage() {
  return (
    <>
      <div className="eyebrow">// Links</div>
      <h1>다른 곳에서도 만나보세요</h1>

      <ul className="link-list">
        <li>
          <a className="link-row" href="#" target="_blank" rel="noopener">
            <div>
              <div className="name">YouTube</div>
              <div className="sub mono">채널 링크를 여기에 연결하세요</div>
            </div>
            <span className="arrow">→</span>
          </a>
        </li>
        <li>
          <a className="link-row" href="#" target="_blank" rel="noopener">
            <div>
              <div className="name">Blog</div>
              <div className="sub mono">블로그 주소를 여기에 연결하세요</div>
            </div>
            <span className="arrow">→</span>
          </a>
        </li>
        <li>
          <a className="link-row" href="#" target="_blank" rel="noopener">
            <div>
              <div className="name">GitHub</div>
              <div className="sub mono">저장소 목록을 여기에 연결하세요</div>
            </div>
            <span className="arrow">→</span>
          </a>
        </li>
        <li>
          <a className="link-row" href="mailto:you@example.com">
            <div>
              <div className="name">Email</div>
              <div className="sub mono">you@example.com</div>
            </div>
            <span className="arrow">→</span>
          </a>
        </li>
      </ul>
    </>
  );
}
