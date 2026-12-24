import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, LifeBuoy, ShieldCheck, Workflow } from "lucide-react"
import { LeadForm } from "@/components/lead-form"
import { BookCallLink } from "@/components/site-elements"
import { site } from "@/lib/site"

const situations = [
  "Your internet provider blames your software vendor.",
  "A new employee starts without the access they need.",
  "A former employee still has access to company files.",
  "Your Wi-Fi keeps dropping during busy hours.",
  "Nobody knows when the last backup was tested.",
  "Your team keeps losing time to the same IT problems.",
]

export function ProblemSection() {
  return (
    <section className="section section--soft" aria-labelledby="problem-heading">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow">The everyday reality</p>
            <h2 id="problem-heading">When something breaks, who takes ownership?</h2>
          </div>
          <p>
            Most of these situations have one thing in common: several vendors and nobody accountable for the whole
            picture. That is the problem ITSquare was built to solve.
          </p>
        </div>
        <div className="problem-grid">
          {situations.map((situation) => (
            <article className="problem-card" key={situation}>
              <span className="problem-card__mark" aria-hidden="true" />
              <p className="problem-card__text">{situation}</p>
            </article>
          ))}
        </div>
        <div className="promise-band">
          <h3>One IT partner. One point of contact. One less thing for you to manage.</h3>
          <p>
            When something breaks, ITSquare investigates the issue, coordinates the technology providers involved and
            keeps you informed until it is resolved. You don&apos;t have to referee the vendor conversation — we own the
            follow-through for you.
          </p>
          <div className="promise-band__points">
            <span>We own the follow-through</span>
            <span>Plain-English updates</span>
            <span>The fix is documented</span>
          </div>
        </div>
      </div>
    </section>
  )
}

const pillars = [
  {
    num: "01",
    title: "Keep your business running",
    description: "Reliable day-to-day support for the systems your team touches every hour.",
    icon: LifeBuoy,
    links: [
      { href: "/services/managed-it", label: "Managed IT support" },
      { href: "/services/networks-wifi", label: "Network and Wi-Fi management" },
      { href: "/services/microsoft-365", label: "Microsoft 365 administration" },
      { href: "/services/managed-it", label: "Technology vendor coordination" },
    ],
    foot: "One team for devices, accounts, networks and vendors.",
  },
  {
    num: "02",
    title: "Protect what matters",
    description: "Practical safeguards for the accounts, devices and data your business depends on.",
    icon: ShieldCheck,
    links: [
      { href: "/services/cybersecurity", label: "Identity and access management" },
      { href: "/services/cybersecurity", label: "Multifactor authentication" },
      { href: "/services/cybersecurity", label: "Endpoint protection" },
      { href: "/services/backup-recovery", label: "Backup and recovery" },
      { href: "/services/cybersecurity", label: "Security configuration reviews" },
      { href: "/services/cybersecurity", label: "Employee onboarding and offboarding" },
    ],
    foot: "Safeguards that are in place, documented and maintained.",
  },
  {
    num: "03",
    title: "Make work easier",
    description: "Small automations that remove repetitive chores without giving up human approval.",
    icon: Workflow,
    links: [
      { href: "/services/it-automation", label: "Workflow automation" },
      { href: "/services/it-automation", label: "Automated employee onboarding" },
      { href: "/services/it-automation", label: "Recurring issue detection" },
      { href: "/services/it-automation", label: "Routine maintenance automation" },
      { href: "/services/it-automation", label: "Application integrations" },
      { href: "/services/managed-it", label: "Technology planning" },
    ],
    foot: "Automation prepares. A person approves.",
  },
] as const

export function ServicesSection() {
  return (
    <section className="section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Services</p>
          <h2 id="services-heading">Everything your business needs to stay connected, protected and productive.</h2>
          <p>
            Three simple pillars. Each one can stand alone or work together as a single managed IT plan — scoped in
            writing with predictable monthly costs.
          </p>
        </div>
        <div className="pillars">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article className="pillar" key={pillar.num}>
                <div className="pillar__top">
                  <span className="pillar__num">{pillar.num}</span>
                  <span className="pillar__glyph">
                    <Icon aria-hidden="true" />
                  </span>
                </div>
                <h3>{pillar.title}</h3>
                <p className="pillar__desc">{pillar.description}</p>
                <ul className="pillar__list">
                  {pillar.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href}>
                        {link.label}
                        <ArrowRight aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="pillar__foot">{pillar.foot}</p>
              </article>
            )
          })}
        </div>
        <div className="services-footer">
          <p>Not sure which part you need? A 15-minute conversation usually makes it clear.</p>
          <Link className="text-link" href="/services" data-analytics="explore_services" data-analytics-source="home-services">
            View all services
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

const clubNeeds = [
  "Court booking systems",
  "Member check-in",
  "Front-desk computers",
  "Guest and staff Wi-Fi",
  "Payment terminal connectivity",
  "Staff account management",
  "Vendor coordination",
  "Business continuity planning",
]

export function SportsSpotlight() {
  return (
    <section className="section" id="industries" aria-labelledby="sports-heading">
      <div className="container sports-split">
        <div className="sports-frame">
          <Image
            src="/images/club-front-desk.jpg"
            alt="Front desk of a modern indoor tennis and pickleball club, with check-in equipment on the counter and courts visible through the glass behind"
            fill
            sizes="(max-width: 1000px) 100vw, 50vw"
          />
          <span className="sports-frame__badge">Specialization · Sports &amp; athletic clubs</span>
        </div>
        <div>
          <p className="eyebrow">Industry specialization</p>
          <h2 id="sports-heading" className="section-title">
            Technology that keeps your club moving.
          </h2>
          <p className="lead">
            From the first morning lesson to the last evening reservation, your members depend on technology that works.
            We help manage the systems behind the experience.
          </p>
          <ul className="sports-needs">
            {clubNeeds.map((need) => (
              <li key={need}>
                <Check aria-hidden="true" />
                {need}
              </li>
            ))}
          </ul>
          <div className="sports-actions">
            <Link href="/sports-clubs" className="button button--primary" data-analytics="explore_sports_clubs" data-analytics-source="home-sports">
              Explore IT for sports clubs
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="sports-also">
            <span>Also serving</span>
            <Link href="/healthcare">Healthcare &amp; dental</Link>
            <Link href="/professional-services">Professional services</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FounderSection() {
  return (
    <section className="section section--soft" id="about" aria-labelledby="founder-heading">
      <div className="container founder-split">
        <div className="founder-split__portrait">
          <Image
            src="/faycal-ben-sassi.jpg"
            alt="Faycal Ben Sassi, founder of ITSquare"
            width={1200}
            height={1650}
            sizes="(max-width: 880px) 100vw, 290px"
          />
        </div>
        <div>
          <p className="eyebrow">Founder-led</p>
          <h2 id="founder-heading" className="section-title">
            Meet the engineer behind ITSquare.
          </h2>
          <blockquote className="founder-split__quote">
            “I started ITSquare because I enjoy solving the technology problems that get in the way of people doing
            their best work.”
          </blockquote>
          <p className="body-copy mt-4">
            My background combines hands-on IT engineering, networking, cybersecurity and automation. I also come from
            competitive tennis, which is why helping sports and athletic facilities is particularly meaningful to me.
          </p>
          <p className="body-copy mt-4">
            When you work with ITSquare, you have a direct connection to the person responsible for your technology.
          </p>
          <ul className="founder-split__facts">
            <li>Faycal Ben Sassi · Founder</li>
            <li>15 years hands-on IT</li>
            <li>AWS Certified Cloud Practitioner</li>
            <li>Google Cybersecurity Professional Certificate</li>
            <li>Competitive tennis background</li>
          </ul>
          <div className="hero__actions">
            <BookCallLink source="home-founder" industry="general">
              Talk with Faycal
            </BookCallLink>
          </div>
        </div>
      </div>
    </section>
  )
}

const processSteps = [
  {
    num: "01",
    title: "Let’s talk",
    text: "A short conversation about your business, your current technology and the issues costing you time.",
  },
  {
    num: "02",
    title: "Understand your environment",
    text: "We agree on the appropriate review, identify priorities and explain the recommended next steps.",
  },
  {
    num: "03",
    title: "Get ongoing support",
    text: "Choose a clearly scoped monthly plan and let ITSquare manage your day-to-day technology.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="how-heading">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 id="how-heading">A straightforward way to get started.</h2>
          </div>
          <p>
            No long sales process and no jargon. We start with a conversation, agree the scope in writing, and only then
            decide what happens next.
          </p>
        </div>
        <div className="steps">
          {processSteps.map((step) => (
            <article className="step-card" key={step.num}>
              <span className="step-card__num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const technologies = ["Microsoft 365", "Microsoft Entra ID", "Microsoft Intune", "AWS", "Okta", "Ubiquiti", "Windows", "macOS"]

export function TrustSection() {
  return (
    <section className="section section--soft" aria-labelledby="trust-heading">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Trust and credibility</p>
          <h2 id="trust-heading">Experienced hands. Transparent process.</h2>
          <p>
            Instead of testimonials you can&apos;t verify, here is the technology we work with, a demonstration you can
            try, and the process we follow.
          </p>
        </div>
        <div className="tech-strip" aria-label="Technologies ITSquare works with">
          {technologies.map((technology) => (
            <span className="tech-chip" key={technology}>
              {technology}
            </span>
          ))}
        </div>
        <p className="trust-disclaimer">
          These are technologies ITSquare works with. Mention of a product does not imply an official partnership or
          certification.
        </p>
        <div className="trust-grid">
          <article className="trust-card">
            <span className="trust-card__kicker">Try it</span>
            <h3>The Readiness Check</h3>
            <p>
              Answer 12 questions about security, HIPAA and AI use. See your score and three practical next steps — no
              email required.
            </p>
            <Link className="text-link" href="/readiness-check">
              Open the free self-check
              <ArrowRight aria-hidden="true" />
            </Link>
          </article>
          <article className="trust-card">
            <span className="trust-card__kicker">Sample deliverable</span>
            <h3>See what a written review looks like</h3>
            <p>
              View a sample report layout from the HIPAA &amp; AI Risk Assessment, clearly marked as illustrative so you
              know exactly what you receive.
            </p>
            <Link className="text-link" href="/risk-assessment">
              View a sample report
              <ArrowRight aria-hidden="true" />
            </Link>
          </article>
          <article className="trust-card">
            <span className="trust-card__kicker">Transparent process</span>
            <h3>Know what happens after you call</h3>
            <p>
              A short conversation, a written scope and an ongoing plan you choose. Nothing starts until you decide it
              should.
            </p>
            <Link className="text-link" href="#how-it-works">
              See how it works
              <ArrowRight aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div className="contact-intro">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-heading">What’s getting in the way of your business?</h2>
          <p>
            Tell us what&apos;s happening. We&apos;ll help you understand your options and whether ITSquare is the right
            fit.
          </p>
          <ul className="contact-points">
            <li>
              <Check aria-hidden="true" />
              A straight answer about whether we&apos;re a good fit
            </li>
            <li>
              <Check aria-hidden="true" />
              A direct conversation with the engineer who owns your technology
            </li>
            <li>
              <Check aria-hidden="true" />
              No pressure to commit to ongoing service
            </li>
          </ul>
          <div className="contact-call">
            <p>Prefer to pick a time?</p>
            <div className="contact-call__row">
              <BookCallLink className="button--on-dark" source="home-contact" industry="general">
                Book a 15-minute call
              </BookCallLink>
              <a className="contact-call__direct" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>
        </div>
        <div className="form-card">
          <h2 className="form-card__title">Tell us what&apos;s going on</h2>
          <p className="form-card__sub">All fields marked * are required. We reply within one business day.</p>
          <LeadForm source="homepage" industry="general" />
        </div>
      </div>
    </section>
  )
}
