"use client"

import Link from "next/link"
import { useState } from "react"

type FacilityZone = {
  id: string
  pin: string
  label: string
  title: string
  description: string
  box: { left: string; top: string; width: string; height: string }
  services: { href: string; label: string }[]
}

const zones: FacilityZone[] = [
  {
    id: "reception",
    pin: "1",
    label: "Reception and check-in",
    title: "Reception and check-in",
    description:
      "Front-desk computers, check-in tablets and the booking system they connect to. We keep the desk equipped, updated and ready for the morning rush — and coordinate with your booking vendor when their platform is involved.",
    box: { left: "6%", top: "75%", width: "31%", height: "16%" },
    services: [
      { href: "/services/managed-it", label: "Managed IT" },
      { href: "/services/networks-wifi", label: "Networks & Wi-Fi" },
    ],
  },
  {
    id: "courts",
    pin: "2",
    label: "Tennis and pickleball courts",
    title: "Tennis and pickleball courts",
    description:
      "Court-side Wi-Fi, score tablets, cameras and audio. We design coverage that reaches the corners of the building and stays stable when every court is busy.",
    box: { left: "6%", top: "9%", width: "57%", height: "62%" },
    services: [
      { href: "/services/networks-wifi", label: "Networks & Wi-Fi" },
      { href: "/services/managed-it", label: "Managed IT" },
    ],
  },
  {
    id: "office",
    pin: "3",
    label: "Management office",
    title: "Management office",
    description:
      "Staff workstations, shared files, email and reporting. We manage accounts, permissions and backups so club records stay protected and easy to reach.",
    box: { left: "66%", top: "9%", width: "28%", height: "22%" },
    services: [
      { href: "/services/microsoft-365", label: "Microsoft 365" },
      { href: "/services/backup-recovery", label: "Backup & Recovery" },
    ],
  },
  {
    id: "guest-wifi",
    pin: "4",
    label: "Guest and staff Wi-Fi",
    title: "Guest and staff Wi-Fi",
    description:
      "Separate networks for members, guests and staff, with sensible security and bandwidth rules. Your guest network stays welcoming without exposing business systems.",
    box: { left: "59%", top: "75%", width: "35%", height: "16%" },
    services: [
      { href: "/services/networks-wifi", label: "Networks & Wi-Fi" },
      { href: "/services/cybersecurity", label: "Cybersecurity" },
    ],
  },
  {
    id: "network",
    pin: "5",
    label: "Network equipment",
    title: "Network equipment",
    description:
      "Routers, firewalls, switches and access points — documented, monitored and maintained so the whole club stays online.",
    box: { left: "66%", top: "59%", width: "28%", height: "13%" },
    services: [
      { href: "/services/networks-wifi", label: "Networks & Wi-Fi" },
      { href: "/services/managed-it", label: "Managed IT" },
    ],
  },
  {
    id: "staff",
    pin: "6",
    label: "Staff workstations",
    title: "Staff workstations",
    description:
      "Managed laptops and desktops with updates, encryption, endpoint protection and multifactor sign-in.",
    box: { left: "66%", top: "34%", width: "28%", height: "22%" },
    services: [
      { href: "/services/managed-it", label: "Managed IT" },
      { href: "/services/cybersecurity", label: "Cybersecurity" },
    ],
  },
  {
    id: "payments",
    pin: "7",
    label: "Payment terminal connectivity",
    title: "Payment terminal connectivity",
    description:
      "We make sure payment terminals have dependable connectivity and help coordinate with your payment processor. The processor remains responsible for its own platform.",
    box: { left: "39%", top: "75%", width: "18%", height: "16%" },
    services: [
      { href: "/services/networks-wifi", label: "Networks & Wi-Fi" },
      { href: "/services/managed-it", label: "Managed IT" },
    ],
  },
]

const courts = [
  { x: 72, y: 76, w: 190, h: 146 },
  { x: 290, y: 76, w: 190, h: 146 },
  { x: 72, y: 246, w: 190, h: 126 },
  { x: 290, y: 246, w: 190, h: 126 },
]

export function FacilityMap() {
  const [activeId, setActiveId] = useState("reception")
  const active = zones.find((zone) => zone.id === activeId) ?? zones[0]

  return (
    <div className="facility-layout">
      <div>
        <div className="facility-map">
          <svg className="plan" viewBox="0 0 800 560" aria-hidden="true">
            <rect x="14" y="14" width="772" height="532" rx="22" fill="#ffffff" stroke="#d7e0ee" strokeWidth="2" />
            <rect x="30" y="30" width="740" height="500" rx="14" fill="#f8faff" stroke="#e6ecf5" strokeWidth="1.5" />

            {/* Walls */}
            <line x1="520" y1="44" x2="520" y2="406" stroke="#e3e8f0" strokeWidth="2" />
            <line x1="536" y1="190" x2="752" y2="190" stroke="#e3e8f0" strokeWidth="2" />
            <line x1="536" y1="328" x2="752" y2="328" stroke="#e3e8f0" strokeWidth="2" />
            <line x1="44" y1="410" x2="752" y2="410" stroke="#e3e8f0" strokeWidth="2" />

            {/* Courts */}
            {courts.map((court) => (
              <g key={`${court.x}-${court.y}`}>
                <rect x={court.x} y={court.y} width={court.w} height={court.h} rx="4" fill="#eef3ff" stroke="#a9bdf5" strokeWidth="1.5" />
                <rect x={court.x + 20} y={court.y + 18} width={court.w - 40} height={court.h - 36} fill="none" stroke="#c7d5fb" strokeWidth="1" />
                <line x1={court.x + court.w / 2} y1={court.y - 4} x2={court.x + court.w / 2} y2={court.y + court.h + 4} stroke="#2457f5" strokeOpacity="0.5" strokeWidth="1.8" />
                <line x1={court.x + 20} y1={court.y + court.h / 2} x2={court.x + court.w - 20} y2={court.y + court.h / 2} stroke="#c7d5fb" strokeWidth="1" />
              </g>
            ))}
            <text x="94" y="64" fontSize="8.5" letterSpacing="0.9" fill="#98a2b3" fontFamily="ui-monospace, monospace">
              COURTS
            </text>

            {/* Management office */}
            <rect x="536" y="62" width="208" height="104" rx="10" fill="#fbfcff" stroke="#e6ecf5" strokeWidth="1.5" />
            <rect x="560" y="106" width="120" height="34" rx="6" fill="#eef3ff" stroke="#b9cdfb" strokeWidth="1" />
            <rect x="584" y="90" width="44" height="14" rx="2" fill="#ffffff" stroke="#b9cdfb" strokeWidth="1" />
            <circle cx="720" cy="122" r="10" fill="#eef3ff" stroke="#b9cdfb" strokeWidth="1" />
            <text x="592" y="80" fontSize="8.5" letterSpacing="0.8" fill="#98a2b3" fontFamily="ui-monospace, monospace">
              MANAGEMENT OFFICE
            </text>

            {/* Staff workstations */}
            <rect x="536" y="204" width="208" height="100" rx="10" fill="#fbfcff" stroke="#e6ecf5" strokeWidth="1.5" />
            <rect x="548" y="248" width="82" height="30" rx="5" fill="#eef3ff" stroke="#b9cdfb" strokeWidth="1" />
            <rect x="646" y="248" width="82" height="30" rx="5" fill="#eef3ff" stroke="#b9cdfb" strokeWidth="1" />
            <rect x="568" y="234" width="42" height="12" rx="2" fill="#ffffff" stroke="#b9cdfb" strokeWidth="1" />
            <rect x="666" y="234" width="42" height="12" rx="2" fill="#ffffff" stroke="#b9cdfb" strokeWidth="1" />
            <text x="592" y="222" fontSize="8.5" letterSpacing="0.8" fill="#98a2b3" fontFamily="ui-monospace, monospace">
              STAFF WORKSTATIONS
            </text>

            {/* Network rack */}
            <rect x="536" y="342" width="208" height="54" rx="10" fill="#fbfcff" stroke="#e6ecf5" strokeWidth="1.5" />
            <rect x="552" y="352" width="56" height="36" rx="5" fill="#0b1426" />
            <circle cx="562" cy="364" r="2.4" fill="#7fa3ff" />
            <circle cx="572" cy="364" r="2.4" fill="#079669" />
            <circle cx="582" cy="364" r="2.4" fill="#7fa3ff" />
            <line x1="560" y1="376" x2="600" y2="376" stroke="#3a4e73" strokeWidth="2" strokeLinecap="round" />
            <line x1="560" y1="382" x2="590" y2="382" stroke="#3a4e73" strokeWidth="2" strokeLinecap="round" />
            <text x="622" y="372" fontSize="8.5" letterSpacing="0.8" fill="#98a2b3" fontFamily="ui-monospace, monospace">
              NETWORK RACK
            </text>

            {/* Reception */}
            <rect x="84" y="454" width="150" height="34" rx="8" fill="#f1f5ff" stroke="#9db8ff" strokeWidth="1.2" />
            <rect x="150" y="434" width="34" height="18" rx="2" fill="#ffffff" stroke="#b9cdfb" strokeWidth="1" />
            <text x="104" y="444" fontSize="8.5" letterSpacing="0.8" fill="#98a2b3" fontFamily="ui-monospace, monospace">
              RECEPTION
            </text>

            {/* Payment terminal */}
            <rect x="372" y="456" width="34" height="42" rx="5" fill="#ffffff" stroke="#9db8ff" strokeWidth="1.2" />
            <rect x="378" y="462" width="22" height="12" rx="2" fill="#eef3ff" stroke="#c7d5fb" strokeWidth="1" />
            <circle cx="383" cy="484" r="1.8" fill="#9db8ff" />
            <circle cx="391" cy="484" r="1.8" fill="#9db8ff" />
            <circle cx="383" cy="491" r="1.8" fill="#9db8ff" />
            <circle cx="391" cy="491" r="1.8" fill="#9db8ff" />
            <text x="330" y="506" fontSize="8.5" letterSpacing="0.8" fill="#98a2b3" fontFamily="ui-monospace, monospace">
              PAYMENTS
            </text>

            {/* Guest Wi-Fi */}
            <circle cx="612" cy="486" r="4" fill="#9db8ff" />
            <path d="M594 472a26 26 0 0 1 36 0" fill="none" stroke="#9db8ff" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M583 460a42 42 0 0 1 58 0" fill="none" stroke="#a9bdf5" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M572 448a58 58 0 0 1 80 0" fill="none" stroke="#c7d5fb" strokeWidth="2.4" strokeLinecap="round" />
            <text x="642" y="444" fontSize="8.5" letterSpacing="0.8" fill="#98a2b3" fontFamily="ui-monospace, monospace">
              GUEST WI-FI
            </text>
          </svg>

          {zones.map((zone) => (
            <button
              key={zone.id}
              type="button"
              className={`facility-zone${activeId === zone.id ? " is-active" : ""}`}
              style={{ left: zone.box.left, top: zone.box.top, width: zone.box.width, height: zone.box.height }}
              aria-pressed={activeId === zone.id}
              aria-label={`Area ${zone.pin}: ${zone.label}`}
              onClick={() => setActiveId(zone.id)}
            >
              <span className="facility-zone__pin" aria-hidden="true">
                {zone.pin}
              </span>
            </button>
          ))}
        </div>
        <p className="facility-map__caption">
          Illustrative floor plan of a typical athletic facility. Your layout and technology will differ.
        </p>
      </div>

      <div className="facility-side">
        <div className="facility-detail" role="region" aria-label="Selected area details" aria-live="polite">
          <div className="facility-detail__top">
            <span className="facility-detail__index">
              Area {active.pin} of {zones.length}
            </span>
            <span className="sample-label">Illustrative</span>
          </div>
          <h3>{active.title}</h3>
          <p>{active.description}</p>
          <div className="facility-detail__services">
            <p>Relevant services</p>
            {active.services.map((service) => (
              <Link key={service.href} href={service.href}>
                {service.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="facility-list">
          <p className="facility-list__title" id="facility-list-title">
            All areas — select one
          </p>
          <ul aria-labelledby="facility-list-title">
            {zones.map((zone) => (
              <li key={zone.id}>
                <button type="button" aria-pressed={activeId === zone.id} onClick={() => setActiveId(zone.id)}>
                  <span className="facility-list__num" aria-hidden="true">
                    {zone.pin}
                  </span>
                  {zone.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
