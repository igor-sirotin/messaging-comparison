import { apps } from '../data/apps.js'
import { FEATURES } from '../data/features.js'

const oldestCheck = apps.map(app => app.checked).sort()[0]
const REPO = 'https://github.com/igor-sirotin/messaging-comparison'

export default function Layout({ children }) {
  return (
    <div className="page">
      <header className="topbar">
        <a className="topbar__app" href="./">
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <rect className="logo__tile" width="64" height="64" rx="12" />
            <path className="logo__ink" stroke="none" d="M16 13 H36 A5 5 0 0 1 41 18 V28 A5 5 0 0 1 36 33 H23 L15 40 V33 A5 5 0 0 1 11 28 V18 A5 5 0 0 1 16 13 Z" />
            <path className="logo__ink-line" d="M47 26 H48 A5 5 0 0 1 53 31 V41 A5 5 0 0 1 49 46 V53 L41 46 H29 A5 5 0 0 1 24 41 V39" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Compare messengers
        </a>
        <a className="topbar__home" href="https://igorsirotin.dev/projects">igorsirotin.dev</a>
      </header>

      <main>
        <header className="masthead">
          <div className="label">Private messaging</div>
          <h1>How private is your messenger</h1>
          <p>{apps.length} messengers, {FEATURES.length} questions on encryption, sign-up, openness and everyday use. Each entry lists its sources.</p>
        </header>
        {children}
      </main>

      <footer className="colophon">
        <p>
          Checked against public sources on <span className="mono">{oldestCheck}</span>. Apps change, so look at the
          sources before you rely on one. Names and logos belong to their owners.
        </p>
        <p>
          I'm a Core Contributor to Logos and Status, which make some of the apps compared here.
        </p>
        <p><a href={REPO}>Source on GitHub</a> · <a href={`${REPO}/issues`}>Report a mistake</a> · <a href="https://igorsirotin.dev/projects/compare-messengers/privacy/">Privacy</a></p>
      </footer>
    </div>
  )
}
