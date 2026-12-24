import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { Brand } from "@/components/brand"
import { industryLinks, serviceLinks, site } from "@/lib/site"

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
]

const resourceLinks = [
  { href: "/readiness-check", label: "Readiness Check" },
  { href: "/risk-assessment", label: "HIPAA Risk Assessment" },
  { href: "/safe-ai", label: "Safe AI" },
  { href: "/partners", label: "For Partners" },
]

function FooterColumn({ title, links }: { title: string; links: readonly { href: string; label: string }[] }) {
  return (
    <nav className="site-footer__col" aria-label={title}>
      <h2 className="site-footer__col-title">{title}</h2>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <Brand />
          <p className="site-footer__tagline">
            Managed IT and cybersecurity for Chicago businesses. One accountable partner who takes ownership of your
            technology so your team can focus on the work.
          </p>
          <a
            className="footer-call"
            href={site.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="book_call"
            data-analytics-source="footer"
          >
            Book a 15-minute call
            <ArrowUpRight aria-hidden="true" />
          </a>
          <address className="site-footer__contact">
            <a href={`mailto:${site.email}`}>
              <Mail aria-hidden="true" />
              {site.email}
            </a>
            <a href={site.phoneHref}>
              <Phone aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <span>
              <MapPin aria-hidden="true" />
              {site.location}
            </span>
          </address>
        </div>
        <div className="site-footer__cols">
          <FooterColumn title="Services" links={serviceLinks} />
          <FooterColumn title="Industries" links={industryLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Resources" links={resourceLinks} />
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>
          © {new Date().getFullYear()} {site.name}. Chicago-based. Founder-led.
        </span>
        <div className="site-footer__legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  )
}
