import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { FacilityMap } from "@/components/facility-map"
import { BreadcrumbJsonLd, FAQList, JsonLd } from "@/components/site-elements"
import { clubItReviewOffer } from "@/lib/offer-config"
import { serviceSchema } from "@/lib/schema"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: { absolute: "IT Support for Tennis & Athletic Clubs | ITSquare Chicago" },
  description:
    "Managed IT support for tennis, pickleball, athletic clubs and fitness facilities in Chicago. Front-desk technology, member Wi-Fi, booking-system coordination, staff access and cybersecurity.",
  alternates: { canonical: "/sports-clubs" },
  openGraph: {
    title: "IT Support for Tennis & Athletic Clubs | ITSquare Chicago",
    description:
      "Technology that keeps your club moving — front-desk computers, member Wi-Fi, booking systems, staff access and cybersecurity for Chicago clubs.",
    url: "/sports-clubs",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "ITSquare — managed IT for sports and athletic clubs" }],
  },
}

const scenarioSteps = [
  {
    time: "8:50 AM",
    title: "Check-in stalls",
    text: "Ten minutes before the first lesson, the front desk cannot check members in. The booking software will not load and a line is forming.",
  },
  {
    time: "8:52 AM",
    title: "One call to ITSquare",
    text: "The club manager calls ITSquare. We ask what changed, who else is affected and whether payments are still working.",
  },
  {
    time: "8:54 AM",
    title: "Find the responsible provider",
    text: "We check the club's internet circuit, local network and the booking vendor's status page to narrow down where the problem sits.",
  },
  {
    time: "9:02 AM",
    title: "Activate the backup procedure",
    text: "While the vendor investigates, staff switch to the agreed paper check-in list and manual payment steps so lessons start on time.",
  },
  {
    time: "9:20 AM",
    title: "Follow up and document",
    text: "Service is restored. We record what happened, confirm the backup steps worked and update the escalation sheet.",
    resolved: true,
  },
]

const clubFaqs = [
  {
    question: "Do you replace our booking or payment software?",
    answer:
      "No. Those platforms stay with their providers. We manage the club-side technology around them and coordinate with the vendor when an issue crosses the boundary.",
  },
  {
    question: "Is the Club IT Review only for tennis clubs?",
    answer:
      "No. It is built for tennis clubs, pickleball facilities, athletic clubs, gyms and fitness centers — any facility with a front desk and members.",
  },
  {
    question: "Are ongoing managed services required?",
    answer:
      "No. The Club IT Review stands on its own. If you would like help implementing the recommendations, managed IT is available — but it is optional.",
  },
  {
    question: "Can you work with our current IT provider or staff?",
    answer:
      "Yes. We agree on responsibilities in writing and work alongside the people who already support your club.",
  },
]

const clubBenefits = [
  "Direct access to the engineer responsible for your technology",
  "Club-specific documentation, not a generic IT binder",
  "Vendor coordination that keeps the club informed at every step",
  "Clear boundaries: we coordinate third-party platforms; we don't claim to own them",
]

export default function SportsClubsPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: clubFaqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }

  return (
    <main id="main-content" className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { label: "Home", href: "/" },
          { label: "Sports & Athletic Clubs", href: "/sports-clubs" },
        ]}
      />
      <JsonLd
        data={serviceSchema({
          name: "Managed IT for Sports & Athletic Clubs",
          description:
            "Managed IT and cybersecurity for tennis clubs, pickleball facilities, athletic clubs and fitness centers in Chicago.",
          path: "/sports-clubs",
        })}
      />
      <JsonLd data={faqSchema} />

      <section className="club-hero" aria-labelledby="club-hero-heading">
        <div className="club-hero__court" aria-hidden="true">
          <span className="club-hero__alley" />
        </div>
        <div className="container club-hero__grid">
          <div>
            <nav className="breadcrumbs breadcrumbs--light" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>Industries</span>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Sports &amp; athletic clubs</span>
            </nav>
            <p className="eyebrow">Managed IT for sports &amp; athletic clubs</p>
            <h1 className="club-hero__title" id="club-hero-heading">
              Keep your courts booked.
              <span>Your members happy.</span>
              <span className="club-hero__accent">Your technology running.</span>
            </h1>
            <p className="club-hero__lead">
              We manage the technology behind your club, from front-desk computers and member Wi-Fi to booking systems,
              staff access and cybersecurity.
            </p>
            <div className="club-hero__actions">
              <a
                className="button button--primary"
                href="#club-it-review"
                data-analytics="club_it_review_interest"
                data-analytics-source="sports-hero"
                data-analytics-industry="sports"
                data-analytics-label="hero-cta"
              >
                Schedule a Club IT Review
                <ArrowRight aria-hidden="true" />
              </a>
              <a className="button button--outline-light" href="#what-we-manage">
                See what we manage
              </a>
            </div>
            <div className="club-hero__meta">
              <span>Tennis</span>
              <span>Pickleball</span>
              <span>Athletic clubs</span>
              <span>Fitness facilities</span>
            </div>
          </div>
          <div className="club-hero__media">
            <Image
              src="/images/indoor-courts.jpg"
              alt="Modern indoor pickleball and tennis courts with crisp white lines, tall black roof trusses and natural daylight from skylights"
              fill
              priority
              sizes="(max-width: 1000px) 100vw, 46vw"
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="outage-heading">
        <div className="container scenario-split">
          <div className="scenario-split__copy">
            <p className="eyebrow">A busy morning, an unexpected outage</p>
            <h2 id="outage-heading">What happens when check-in stops ten minutes before the first lesson?</h2>
            <p>
              It is 8:50 a.m. The front desk is busy, the first lesson is about to start and the booking screen will not
              load. Members are waiting at the counter. Nobody is sure yet whether the internet, the local network or
              the software is at fault.
            </p>
            <p>
              With ITSquare, you call one person. We ask what changed, test the club-side network, check the internet
              circuit, then contact the responsible provider. While they investigate, your staff switch to the backup
              procedure you already agreed and practiced — so lessons start on time.
            </p>
            <p className="scenario-split__note">
              Booking and payment platforms are provided by third-party vendors. ITSquare does not own or control those
              platforms — we manage the club-side technology around them and coordinate the troubleshooting.
            </p>
          </div>
          <div className="scenario-card">
            <div className="scenario-card__head">
              <strong>Example scenario</strong>
              <span className="sample-label">Illustrative</span>
            </div>
            <ol className="scenario-steps">
              {scenarioSteps.map((step) => (
                <li key={step.time} className={"resolved" in step && step.resolved ? "is-resolved" : undefined}>
                  <span className="scenario-steps__time">{step.time}</span>
                  <div>
                    <p className="scenario-steps__title">{step.title}</p>
                    <p className="scenario-steps__text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="scenario-card__foot">
              Illustrative example only. Actual steps depend on your vendors, contracts and the backup procedure agreed
              with your club.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--soft" id="what-we-manage" aria-labelledby="facility-heading">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow">What we manage</p>
              <h2 id="facility-heading">Look around a typical club.</h2>
            </div>
            <p>
              Select an area of the facility to see the technology behind it and how ITSquare supports it. A full list is
              available beside the map for keyboard, screen-reader and mobile use.
            </p>
          </div>
          <FacilityMap />
        </div>
      </section>

      <section className="section" id="club-it-review" aria-labelledby="offer-heading">
        <div className="container club-offer">
          <div className="club-offer__copy">
            <p className="eyebrow">The Club IT Review</p>
            <h2 id="offer-heading">Give your front desk a plan for the next outage.</h2>
            <p>
              An onsite working session to map the technology your club depends on, identify the operational risks and
              leave your team with something they can actually use during a busy morning.
            </p>
            <ul className="deliverable-list">
              {clubItReviewOffer.deliverables.map((item) => (
                <li key={item.title}>
                  <Check aria-hidden="true" />
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="offer-terms">
              {clubItReviewOffer.publicPriceVisible ? (
                <>
                  <p>
                    <strong>
                      ${clubItReviewOffer.fee} for one location
                    </strong>
                    , including up to {clubItReviewOffer.includedHours} hours of preparation, walkthrough and
                    documentation.
                  </p>
                  <p>
                    Sign a managed IT agreement within {clubItReviewOffer.creditWindowDays} days and the fee is credited
                    toward onboarding.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong>One fixed fee per location.</strong> The fee and any credit terms are confirmed in writing
                    before the session is booked.
                  </p>
                  <p>
                    Includes up to {clubItReviewOffer.includedHours} hours of preparation, walkthrough and documentation.
                  </p>
                </>
              )}
              <p>Ongoing managed services are optional. The review stands on its own.</p>
            </div>
            <div className="club-offer__actions">
              <a
                className="button button--primary"
                href={site.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics="club_it_review_interest"
                data-analytics-source="club-it-review"
                data-analytics-industry="sports"
                data-analytics-label="offer-cta"
              >
                Book a 15-minute introduction
                <ArrowUpRight aria-hidden="true" />
              </a>
              <Link className="text-link" href="/contact?industry=sports">
                Ask a question first
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="deliverable" role="group" aria-label="Sample Club IT Review deliverable">
            <div className="deliverable__head">
              <div>
                <p>Sample deliverable</p>
                <strong>Front-desk technology plan</strong>
              </div>
              <span className="sample-label">Sample</span>
            </div>
            <div className="deliverable__body">
              <div className="deliverable__section">
                <p className="deliverable__label">Vendor &amp; escalation sheet</p>
                <div className="deliverable__row">
                  <strong>Booking platform</strong>
                  <span>Vendor support &amp; escalation path</span>
                </div>
                <div className="deliverable__row">
                  <strong>Internet provider</strong>
                  <span>Circuit ID &amp; support line</span>
                </div>
                <div className="deliverable__row">
                  <strong>Payment processor</strong>
                  <span>Merchant support contact</span>
                </div>
              </div>
              <div className="deliverable__section">
                <p className="deliverable__label">Backup procedure</p>
                <ul className="deliverable__list">
                  <li>
                    <span>01</span>Paper check-in list location and owner
                  </li>
                  <li>
                    <span>02</span>Guest Wi-Fi fallback for member communications
                  </li>
                  <li>
                    <span>03</span>Manual payment steps and reconciliation
                  </li>
                </ul>
              </div>
              <div className="deliverable__section">
                <p className="deliverable__label">Three prioritized improvements</p>
                <ul className="deliverable__list">
                  <li>
                    <span>01</span>Confirm a backup internet path for the front desk
                  </li>
                  <li>
                    <span>02</span>Document the booking vendor&apos;s escalation steps
                  </li>
                  <li>
                    <span>03</span>Separate guest Wi-Fi from club operations
                  </li>
                </ul>
              </div>
              <p className="deliverable__foot">
                Sample. Illustrative content only — not a real club&apos;s plan or findings. Your review is written for
                your facility.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="club-founder-heading">
        <div className="container about-grid">
          <div>
            <p className="eyebrow">The person behind the work</p>
            <h2 id="club-founder-heading" className="section-title">
              A club IT specialist who actually plays the game.
            </h2>
            <p className="body-copy mt-5">
              ITSquare is led by Faycal Ben Sassi — an IT engineer with hands-on experience in networking, cloud
              infrastructure, cybersecurity and automation, and a competitive tennis background.
            </p>
            <p className="body-copy mt-4">
              That combination matters at a club. We understand a busy front desk, a full lesson schedule and what it
              feels like when the booking screen stops responding at the worst possible moment.
            </p>
          </div>
          <ul className="about-points">
            {clubBenefits.map((benefit) => (
              <li key={benefit}>
                <Check aria-hidden="true" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="club-faq-heading">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow">Common questions</p>
            <h2 id="club-faq-heading" className="section-title">
              Before you book a review.
            </h2>
            <p className="body-copy mt-4">Straight answers for general managers and owners.</p>
          </div>
          <FAQList items={clubFaqs} />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container cta-band">
          <div>
            <p className="eyebrow">Start with a conversation</p>
            <h2>Let&apos;s give your front desk a calmer morning.</h2>
            <p>
              Tell us about your club and where technology gets in the way. We&apos;ll explain whether the Club IT Review
              fits.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              className="button button--primary"
              href={site.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="club_it_review_interest"
              data-analytics-source="sports-cta"
              data-analytics-industry="sports"
              data-analytics-label="cta-band"
            >
              Book a 15-minute introduction
              <ArrowUpRight aria-hidden="true" />
            </a>
            <Link href="/contact?industry=sports" className="button button--outline-light">
              Send a message
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
