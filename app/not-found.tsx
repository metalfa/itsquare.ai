import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BookCallLink } from "@/components/site-elements"

export default function NotFound() {
  return (
    <main id="main-content" className="page-shell">
      <section className="section">
        <div className="container--narrow text-center">
          <p className="eyebrow justify-center">Page not found</p>
          <h1 className="display-title mx-auto">Let&apos;s get you back on track.</h1>
          <p className="lead mx-auto">
            That address may have changed. Start at the home page, explore our services, or book a short call.
          </p>
          <div className="hero__actions justify-center">
            <Link href="/" className="button button--secondary">
              Home
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/services" className="button button--secondary">
              Services
            </Link>
            <BookCallLink source="not-found" industry="general" />
          </div>
        </div>
      </section>
    </main>
  )
}
