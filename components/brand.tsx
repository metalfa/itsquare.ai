import Link from "next/link"

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="brand-link" aria-label="ITSquare home">
      <svg aria-hidden="true" className="brand-mark" viewBox="0 0 40 40" fill="none">
        <rect x="4.5" y="4.5" width="21" height="21" rx="4.5" stroke="var(--primary)" strokeWidth="2.4" />
        <rect x="14.5" y="14.5" width="21" height="21" rx="4.5" fill="var(--background)" stroke="var(--navy)" strokeWidth="2.4" />
      </svg>
      <span className="brand-wordmark">
        <strong>ITSquare</strong>
        <small>.ai</small>
      </span>
    </Link>
  )
}
