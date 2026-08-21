function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="#FF0000" aria-hidden="true">
      <path d="M23.498 6.186a2.994 2.994 0 0 0-2.107-2.117C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.391.524A2.994 2.994 0 0 0 .502 6.186 31.174 31.174 0 0 0 0 12a31.174 31.174 0 0 0 .502 5.814 2.994 2.994 0 0 0 2.107 2.117c1.886.524 9.391.524 9.391.524s7.505 0 9.391-.524a2.994 2.994 0 0 0 2.107-2.117A31.174 31.174 0 0 0 24 12a31.174 31.174 0 0 0-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

function VelogIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#20C997" />
      <path d="M6 7h3.2l2.8 8.4L14.8 7H18l-4.6 12H10.6L6 7Z" fill="#fff" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="var(--ink)" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--muted)" strokeWidth="1.8" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  );
}

export default function LinksPage() {
  return (
    <>
      <div className="eyebrow">Links</div>
      <h1>다른 곳에서도 만나보세요</h1>

      <ul className="link-list">
        <li>
          <a className="link-row" href="https://www.youtube.com/@LostJourney-28" target="_blank" rel="noopener">
            <div className="link-row-main">
              <span className="link-symbol"><YouTubeIcon /></span>
              <div>
                <div className="name">YouTube</div>
                <div className="sub mono">https://www.youtube.com/@LostJourney-28</div>
              </div>
            </div>
            <span className="arrow">→</span>
          </a>
        </li>
        <li>
          <a className="link-row" href="https://velog.io/@lostjourney28/posts" target="_blank" rel="noopener">
            <div className="link-row-main">
              <span className="link-symbol"><VelogIcon /></span>
              <div>
                <div className="name">Velog</div>
                <div className="sub mono">https://velog.io/@lostjourney28/posts</div>
              </div>
            </div>
            <span className="arrow">→</span>
          </a>
        </li>
        <li>
          <a className="link-row" href="https://github.com/LostJourney" target="_blank" rel="noopener">
            <div className="link-row-main">
              <span className="link-symbol"><GitHubIcon /></span>
              <div>
                <div className="name">GitHub</div>
                <div className="sub mono">https://github.com/LostJourney</div>
              </div>
            </div>
            <span className="arrow">→</span>
          </a>
        </li>
        <li>
          <a className="link-row" href="mailto:lostjourney28@gmail.com">
            <div className="link-row-main">
              <span className="link-symbol"><EmailIcon /></span>
              <div>
                <div className="name">Email</div>
                <div className="sub mono">lostjourney28@gmail.com</div>
              </div>
            </div>
            <span className="arrow">→</span>
          </a>
        </li>
      </ul>
    </>
  );
}
