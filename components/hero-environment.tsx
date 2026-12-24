"use client"

import { useRef, useState, type KeyboardEvent } from "react"
import { Blocks, DatabaseBackup, KeyRound, Laptop, Mail, Network } from "lucide-react"

const items = [
  {
    id: "network",
    label: "Business network",
    status: "Monitored",
    icon: Network,
    title: "Business network",
    text: "The router, firewall and switches that connect your office, guest Wi-Fi and cloud tools. When the internet drops, everything else feels it.",
    help: "We design, document and maintain the network so it stays fast, segmented and secure — and coordinate with your internet provider when the line is the problem.",
  },
  {
    id: "devices",
    label: "Employee devices",
    status: "Managed",
    icon: Laptop,
    title: "Employee devices",
    text: "The laptops, desktops and phones used every day for email, payments, scheduling and customer records.",
    help: "We keep devices updated, encrypted and protected, and replace them on a sensible schedule before they become the problem.",
  },
  {
    id: "m365",
    label: "Microsoft 365",
    status: "Administered",
    icon: Mail,
    title: "Microsoft 365",
    text: "Email, shared files, Teams and the account every other tool signs in with.",
    help: "We configure and administer Microsoft 365, tighten sign-in settings and keep files organized so people can find their work.",
  },
  {
    id: "access",
    label: "Staff access",
    status: "Protected",
    icon: KeyRound,
    title: "Staff access",
    text: "Who can open which system, and what happens when someone joins or leaves the team.",
    help: "We use named accounts, multifactor sign-in and clear permissions — with a timely offboarding step for every departure.",
  },
  {
    id: "backups",
    label: "Data backups",
    status: "Tested",
    icon: DatabaseBackup,
    title: "Data backups",
    text: "Separate copies of the files, email and records you could not afford to lose.",
    help: "We monitor backups, test restores on an agreed schedule and write down how recovery works before you need it.",
  },
  {
    id: "apps",
    label: "Business applications",
    status: "Coordinated",
    icon: Blocks,
    title: "Business applications",
    text: "Booking platforms, accounting software, payment tools and the other services that run the business.",
    help: "We manage the business-side setup and integrations, and coordinate with each vendor when a problem crosses boundaries.",
  },
] as const

export function HeroEnvironment() {
  const [activeId, setActiveId] = useState<(typeof items)[number]["id"]>(items[0].id)
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([])
  const active = items.find((item) => item.id === activeId) ?? items[0]

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % items.length
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + items.length) % items.length
    else if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = items.length - 1
    if (nextIndex === null) return
    event.preventDefault()
    setActiveId(items[nextIndex].id)
    tabsRef.current[nextIndex]?.focus()
  }

  return (
    <aside className="env-card" aria-label="Illustrative example of what ITSquare manages for a typical small business">
      <div className="env-card__head">
        <div>
          <p className="env-card__kicker">Managed environment</p>
          <h2 className="env-card__title">A typical small business</h2>
        </div>
        <span className="sample-label">Illustrative example</span>
      </div>
      <div className="env-card__body">
        <div className="env-tabs" role="tablist" aria-label="Explore what ITSquare manages">
          {items.map((item, index) => {
            const Icon = item.icon
            const selected = item.id === activeId
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabsRef.current[index] = node
                }}
                type="button"
                role="tab"
                id={`env-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="env-detail"
                tabIndex={selected ? 0 : -1}
                className="env-tab"
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="env-tab__icon">
                  <Icon aria-hidden="true" />
                </span>
                <span>
                  <span className="env-tab__label">{item.label}</span>
                  <span className="env-tab__status">{item.status}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div id="env-detail" role="tabpanel" aria-labelledby={`env-tab-${active.id}`} className="env-detail">
          <div className="env-detail__top">
            <h3 className="env-detail__title">{active.title}</h3>
            <span className="env-detail__chip">{active.status}</span>
          </div>
          <p className="env-detail__text">{active.text}</p>
          <p className="env-detail__help">
            <span>
              <strong>How ITSquare helps:</strong> {active.help}
            </span>
          </p>
        </div>
        <p className="env-card__note">
          Illustrative example of a typical small business environment. Not live monitoring data and not a customer
          dashboard.
        </p>
      </div>
    </aside>
  )
}
