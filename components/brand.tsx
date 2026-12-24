import Image from "next/image"
import Link from "next/link"

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="brand-link" aria-label="ITSquare home">
      <Image
        src="/logo.png"
        alt=""
        width={72}
        height={72}
        className="brand-mark"
        priority
      />
      <span className="brand-wordmark">
        <strong>ITSquare</strong>
        <small>.ai</small>
      </span>
    </Link>
  )
}
