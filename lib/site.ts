export const site = {
  name: "ITSquare",
  url: "https://itsquare.ai",
  email: "bensassi.faysel@itsquare.ai",
  phoneDisplay: "(773) 837-3043",
  phoneHref: "tel:+17738373043",
  location: "Chicago, Illinois",
  founder: "Faycal Ben Sassi",
  calendlyUrl: "https://calendly.com/bensassi-faysel/discovery-call",
} as const

export const serviceLinks = [
  {
    href: "/services/managed-it",
    label: "Managed IT",
    description: "Day-to-day support, devices and vendor coordination under one roof.",
  },
  {
    href: "/services/cybersecurity",
    label: "Cybersecurity",
    description: "Identity, MFA, endpoint protection and practical security reviews.",
  },
  {
    href: "/services/microsoft-365",
    label: "Microsoft 365",
    description: "Email, files, Teams and account administration done properly.",
  },
  {
    href: "/services/networks-wifi",
    label: "Networks & Wi-Fi",
    description: "Reliable, segmented networks that reach every corner of your space.",
  },
  {
    href: "/services/it-automation",
    label: "IT Automation",
    description: "Approved workflows that take repetitive chores off the list.",
  },
  {
    href: "/services/backup-recovery",
    label: "Backup & Recovery",
    description: "Backups that are monitored, tested and documented.",
  },
] as const

export const industryLinks = [
  {
    href: "/sports-clubs",
    label: "Sports & Athletic Clubs",
    description: "Tennis, pickleball, athletic clubs and fitness facilities.",
  },
  {
    href: "/healthcare",
    label: "Healthcare & Dental",
    description: "Independent medical and dental practices.",
  },
  {
    href: "/professional-services",
    label: "Professional Services",
    description: "Law, accounting, insurance, consulting and agencies.",
  },
] as const

export const industryPaths = industryLinks.map(({ href }) => href)
