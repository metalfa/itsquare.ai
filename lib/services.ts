export type ServiceFaq = { question: string; answer: string }
export type ServiceStep = { title: string; text: string }
export type ServiceOutcome = { title: string; text: string }
export type ServiceIndustryLink = { href: string; label: string }

export type Service = {
  slug: string
  name: string
  summary: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  headline: string
  lead: string
  outcomesHeading: string
  outcomesIntro: string
  outcomes: ServiceOutcome[]
  includedHeading: string
  included: string[]
  approachHeading: string
  approach: ServiceStep[]
  faqs: ServiceFaq[]
  related: string[]
  relatedIndustries: ServiceIndustryLink[]
}

const allIndustries: ServiceIndustryLink[] = [
  { href: "/sports-clubs", label: "Sports & athletic clubs" },
  { href: "/healthcare", label: "Healthcare & dental" },
  { href: "/professional-services", label: "Professional services" },
]

export const services: Service[] = [
  {
    slug: "managed-it",
    name: "Managed IT",
    summary: "Day-to-day support, device management, vendor coordination and technology planning under one accountable partner.",
    metaTitle: "Managed IT Services for Chicago Small Businesses",
    metaDescription:
      "Founder-led managed IT support for Chicago small and mid-sized businesses: help desk, device management, vendor coordination and technology planning.",
    eyebrow: "Services · Managed IT",
    headline: "One accountable IT partner for the whole business.",
    lead: "From the help desk to the router closet, ITSquare handles the day-to-day work of keeping your technology reliable — and coordinates the vendors who touch it.",
    outcomesHeading: "What changes when someone owns the whole picture.",
    outcomesIntro:
      "Good IT support is less about tickets and more about what stops happening: the repeat problems, the surprise invoices and the “who is handling this?” conversations.",
    outcomes: [
      {
        title: "Fewer recurring frustrations",
        text: "We look for the reason a problem keeps coming back, fix the underlying cause properly and document what changed.",
      },
      {
        title: "Predictable technology costs",
        text: "A clearly scoped monthly plan, agreed in writing, so surprises are the exception rather than the norm.",
      },
      {
        title: "One person who knows your environment",
        text: "You talk directly with the engineer responsible for your technology — not a rotating queue of strangers.",
      },
    ],
    includedHeading: "What's included in managed IT",
    included: [
      "Help desk for your team — remote and onsite in Chicagoland",
      "Laptop, desktop and mobile device management",
      "Network, Wi-Fi and internet circuit oversight",
      "Microsoft 365 and account administration",
      "Vendor coordination and escalation",
      "Documented environment and asset inventory",
      "Proactive maintenance and update planning",
      "Regular technology review and planning",
    ],
    approachHeading: "How we work",
    approach: [
      { title: "Let’s talk", text: "A short conversation about your business, your current setup and the issues costing your team time." },
      { title: "Understand the environment", text: "We review devices, accounts, network and vendors, agree on priorities and put the scope in writing." },
      { title: "Ongoing support", text: "We take on the agreed day-to-day work, keep documentation current and meet regularly to plan ahead." },
    ],
    faqs: [
      {
        question: "Can we keep our current IT person or vendor?",
        answer:
          "Yes. We can work alongside your existing team or provider with clearly defined responsibilities, where you approve the arrangement.",
      },
      {
        question: "Do you support teams outside Chicago?",
        answer: "Yes. Onsite work is available in Chicagoland; remote support is available nationwide.",
      },
      {
        question: "How is pricing set?",
        answer:
          "Managed IT is a monthly plan scoped per user and environment. We confirm the scope and price in writing before work begins.",
      },
    ],
    related: ["networks-wifi", "cybersecurity", "backup-recovery"],
    relatedIndustries: allIndustries,
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    summary: "Practical safeguards for accounts, devices and access — identity, MFA, endpoint protection and security reviews.",
    metaTitle: "Small Business Cybersecurity in Chicago",
    metaDescription:
      "Practical cybersecurity for Chicago small businesses: identity and access management, multifactor authentication, endpoint protection and security configuration reviews.",
    eyebrow: "Services · Cybersecurity",
    headline: "Practical protection for the accounts and devices your business depends on.",
    lead: "Most small business security incidents start with a stolen password, an unmanaged device or an account that outlived the person who used it. We put sensible safeguards in place, document them and help your team follow through.",
    outcomesHeading: "Security that fits a working business.",
    outcomesIntro:
      "You don't need an enterprise security program. You need the safeguards that materially reduce common risks — working quietly in the background.",
    outcomes: [
      {
        title: "Stolen passwords are harder to use",
        text: "Multifactor authentication on email, Microsoft 365 and key applications, configured to protect accounts without slowing your team down.",
      },
      {
        title: "Devices are managed and watched",
        text: "Endpoint protection, timely updates, encryption and device management standards, with alerts reviewed by a person.",
      },
      {
        title: "Access matches the job",
        text: "Named accounts, clear permissions and a timely offboarding step when someone leaves.",
      },
    ],
    includedHeading: "What's included in cybersecurity",
    included: [
      "Identity and access reviews",
      "Multifactor authentication rollout",
      "Endpoint protection and device hardening",
      "Security configuration reviews for Microsoft 365 and core applications",
      "Employee onboarding and offboarding access steps",
      "Password and phishing guidance for staff",
      "Incident response planning and contact sheets",
      "Prioritized remediation list, documented in plain English",
    ],
    approachHeading: "How we approach security",
    approach: [
      { title: "Review", text: "We look at accounts, sign-in settings, devices, backups and access — and rank what matters most." },
      { title: "Harden", text: "We put the agreed safeguards in place, test them and document what was configured." },
      {
        title: "Maintain",
        text: "We keep the safeguards current as staff, devices and software change, and help with questions from insurers or clients.",
      },
    ],
    faqs: [
      {
        question: "Can you guarantee we won't be hacked?",
        answer:
          "No. Any provider who promises that is overstating what is possible. We focus on the safeguards that materially reduce common risks, keep them working and document the work.",
      },
      {
        question: "Do we need to replace all our software?",
        answer: "No. We start with the tools you already use and recommend a change only when it clearly reduces risk or complexity.",
      },
      {
        question: "Can this help with insurance or client questionnaires?",
        answer:
          "Often, yes. We can align the work with the requirements you are answering — cyber insurance questionnaires, HIPAA or client contracts — while being clear about what the work does and does not certify.",
      },
    ],
    related: ["managed-it", "microsoft-365", "backup-recovery"],
    relatedIndustries: [
      { href: "/healthcare", label: "Healthcare & dental" },
      { href: "/professional-services", label: "Professional services" },
      { href: "/sports-clubs", label: "Sports & athletic clubs" },
    ],
  },
  {
    slug: "microsoft-365",
    name: "Microsoft 365",
    summary: "Email, files, Teams, accounts and sign-in — configured properly, secured and supported every day.",
    metaTitle: "Microsoft 365 Support & Administration in Chicago",
    metaDescription:
      "Microsoft 365 administration for Chicago small businesses: email, Teams, SharePoint, OneDrive, account hygiene, multifactor sign-in and licensing guidance.",
    eyebrow: "Services · Microsoft 365",
    headline: "Microsoft 365 that's set up properly and supported every day.",
    lead: "Email, files, Teams and sign-in all live inside Microsoft 365. We set it up to fit how your team actually works, keep it secure and support the people who use it.",
    outcomesHeading: "The platform behind your daily work.",
    outcomesIntro:
      "When Microsoft 365 is configured with care, everyday work gets quieter: email arrives, files are in the right place and new staff can sign in on day one.",
    outcomes: [
      {
        title: "Email that stays reliable",
        text: "Mailboxes, spam and phishing settings and sign-in rules configured to protect everyday communication.",
      },
      {
        title: "Faster onboarding",
        text: "Accounts, groups and permissions prepared from a clear, repeatable checklist for each new hire.",
      },
      {
        title: "Files people can find",
        text: "Shared drives and SharePoint organized around how your team works — not around how it was first set up.",
      },
    ],
    includedHeading: "What's included in Microsoft 365 support",
    included: [
      "Tenant setup and configuration",
      "Mailbox management and email security settings",
      "Teams, SharePoint and OneDrive organization",
      "User accounts, groups and permissions",
      "Multifactor authentication and sign-in policies with Microsoft Entra ID",
      "Device enrollment with Microsoft Intune where appropriate",
      "Licensing guidance to avoid over- or under-buying",
      "Day-to-day support for staff",
    ],
    approachHeading: "How we work",
    approach: [
      { title: "Assess", text: "We review your current setup, licenses and how people actually use email, files and Teams." },
      { title: "Configure", text: "We tidy accounts, secure sign-in, organize files and set the standards your team needs." },
      { title: "Support", text: "We handle day-to-day administration and questions so your team can stay focused on clients and revenue." },
    ],
    faqs: [
      {
        question: "Can you help if we are not sure what licenses we need?",
        answer: "Yes. We review what your team actually uses and recommend the licensing level that fits, without over-buying.",
      },
      {
        question: "Do you handle migrations?",
        answer:
          "We can review your current email and file setup and plan a careful migration where it makes sense. Scope and steps are agreed before anything moves.",
      },
      {
        question: "Do you only support Microsoft tools?",
        answer:
          "Microsoft 365 is a core part of our work, and we also support Windows, macOS, Entra ID, Intune, Okta, AWS and Ubiquiti. We'll recommend a different path if it is a better fit.",
      },
    ],
    related: ["managed-it", "cybersecurity", "it-automation"],
    relatedIndustries: [
      { href: "/professional-services", label: "Professional services" },
      { href: "/healthcare", label: "Healthcare & dental" },
      { href: "/sports-clubs", label: "Sports & athletic clubs" },
    ],
  },
  {
    slug: "networks-wifi",
    name: "Networks & Wi-Fi",
    summary: "Network design, installation and Wi-Fi management for offices, clubs and multi-room spaces.",
    metaTitle: "Business Networks & Wi-Fi Support in Chicago",
    metaDescription:
      "Reliable business networks and Wi-Fi: design, installation and ongoing management for small businesses, clubs and multi-room offices in Chicago.",
    eyebrow: "Services · Networks & Wi-Fi",
    headline: "Networks and Wi-Fi that reach every room — and stay up.",
    lead: "A business network has to support everything else: payments, bookings, email, calls and guest Wi-Fi. We design, install and maintain networks that are fast, segmented and documented.",
    outcomesHeading: "When the network is right, everything else works.",
    outcomesIntro:
      "Many “software problems” are network problems in disguise. We start with a clean design, then keep it documented and maintained.",
    outcomes: [
      {
        title: "Wi-Fi that holds up when it's busy",
        text: "Access points placed and tuned for real coverage — including the corners, the courts and the back office.",
      },
      {
        title: "Guest and staff networks kept separate",
        text: "Separate networks for members, guests and staff, with sensible security and bandwidth rules.",
      },
      {
        title: "A documented network you own",
        text: "You know what equipment is installed, where it is and how it is configured — no mystery closet.",
      },
    ],
    includedHeading: "What's included in networks & Wi-Fi",
    included: [
      "Network review and coverage survey",
      "Router, firewall and switch setup and management",
      "Access point placement and Wi-Fi tuning",
      "Separate guest, staff and device networks",
      "Structured cabling and equipment installation in Chicagoland",
      "Network documentation and asset records",
      "Internet circuit coordination with providers",
      "Ongoing maintenance and remote support",
    ],
    approachHeading: "How we work",
    approach: [
      { title: "Walk the space", text: "We visit or review floor plans, test coverage and talk to the people who use the network every day." },
      { title: "Plan and build", text: "We recommend sensible hardware, agree the design in writing and install it carefully." },
      { title: "Maintain", text: "We keep firmware current, monitor key links and adjust as your space or team changes." },
    ],
    faqs: [
      {
        question: "Can you work with hardware we already own?",
        answer:
          "Yes. We work with Ubiquiti and other common business networking products, and we will tell you honestly when existing equipment is or isn't worth keeping.",
      },
      {
        question: "Can you help with Wi-Fi that drops in one area?",
        answer:
          "Yes. We start with a walkthrough and coverage survey, then address placement, configuration and cabling or hardware only where it is needed.",
      },
      {
        question: "Do you provide cabling?",
        answer: "Yes. Structured cabling and equipment installation are available for onsite projects in Chicagoland.",
      },
    ],
    related: ["managed-it", "cybersecurity", "backup-recovery"],
    relatedIndustries: [
      { href: "/sports-clubs", label: "Sports & athletic clubs" },
      { href: "/professional-services", label: "Professional services" },
      { href: "/healthcare", label: "Healthcare & dental" },
    ],
  },
  {
    slug: "it-automation",
    name: "IT Automation",
    summary: "Human-approved workflows for onboarding, recurring issues, maintenance and application integrations.",
    metaTitle: "IT Automation for Small Business Workflows in Chicago",
    metaDescription:
      "Practical, human-approved automation for Chicago small businesses: employee onboarding, recurring issue detection, routine maintenance and application integrations.",
    eyebrow: "Services · IT Automation",
    headline: "Reduce the repetitive IT work without removing the human sign-off.",
    lead: "Automation is at its best when it removes chores and keeps people in control. We build small, dependable workflows that handle routine steps — and leave sensitive decisions with an accountable person.",
    outcomesHeading: "Less busywork, more control.",
    outcomesIntro:
      "The best automations are quiet. They prepare, notify and document — and they always work within limits you have approved.",
    outcomes: [
      {
        title: "New hires start with the right access — on time",
        text: "Onboarding requests, approvals and setup steps flow in a clear order, with sensitive access reviewed by a person.",
      },
      {
        title: "Routine maintenance happens without reminders",
        text: "Updates, reports and recurring checks run on a schedule and raise anything unusual for review.",
      },
      {
        title: "Repetitive requests stop landing on someone's desk",
        text: "Small tasks are handled consistently and leave a record of what was done.",
      },
    ],
    includedHeading: "What's included in IT automation",
    included: [
      "Employee onboarding workflow design",
      "Employee offboarding checklists and reminders",
      "Recurring issue detection and root-cause follow-up",
      "Automated routine maintenance and update reporting",
      "Application integrations between tools you already use",
      "Approval steps for sensitive actions",
      "Documentation of every automated workflow",
      "Ongoing review as the business changes",
    ],
    approachHeading: "How we work",
    approach: [
      { title: "Find the friction", text: "We look for tasks that are repetitive, rules-based and prone to being forgotten." },
      { title: "Design with approval in mind", text: "Every workflow is drawn before it is built, with clear human checkpoints for anything sensitive." },
      { title: "Build, test and document", text: "We build it with the tools you already use, test the edge cases and write down how it works." },
    ],
    faqs: [
      {
        question: "Will automation do anything without our approval?",
        answer:
          "No. Sensitive actions keep a human approval step. Automation handles preparation, reminders and routine configuration within limits you approve.",
      },
      {
        question: "Do we need new software?",
        answer: "Often no. We start with the tools you already use and add something new only when it clearly earns its place.",
      },
      {
        question: "What is a good first workflow to automate?",
        answer:
          "Employee onboarding is a common starting point: a manager submits a request, access is approved, accounts and permissions are prepared, and the manager receives a confirmation.",
      },
    ],
    related: ["managed-it", "microsoft-365", "cybersecurity"],
    relatedIndustries: [
      { href: "/professional-services", label: "Professional services" },
      { href: "/healthcare", label: "Healthcare & dental" },
      { href: "/sports-clubs", label: "Sports & athletic clubs" },
    ],
  },
  {
    slug: "backup-recovery",
    name: "Backup & Recovery",
    summary: "Backup coverage, monitoring, restore testing and a written recovery plan people can follow.",
    metaTitle: "Backup & Recovery for Small Businesses in Chicago",
    metaDescription:
      "Backups that are planned, monitored and tested for Chicago small businesses: documented recovery plans for Microsoft 365, files, devices and business applications.",
    eyebrow: "Services · Backup & Recovery",
    headline: "A backup is only useful if it can be restored.",
    lead: "We design backups around the data your business can't afford to lose, monitor them, test restores and write down exactly what to do if something goes wrong.",
    outcomesHeading: "Recovery you have already practiced.",
    outcomesIntro:
      "The goal is not a backup product. It is being able to get back to work with a clear head — using steps your team has already walked through.",
    outcomes: [
      {
        title: "Backups you can trust",
        text: "Coverage designed around the files, email and applications that matter, with monitoring so silent failures get caught.",
      },
      {
        title: "A recovery plan people can follow",
        text: "A short, written runbook with named responsibilities — not a folder of vendor manuals.",
      },
      {
        title: "Less panic when something goes wrong",
        text: "When the unexpected happens, you know the first calls, the first steps and what can be restored.",
      },
    ],
    includedHeading: "What's included in backup & recovery",
    included: [
      "Backup coverage review for files, email and applications",
      "Backup configuration and retention planning",
      "Microsoft 365 backup where appropriate for your licensing",
      "Device backup guidance for staff",
      "Scheduled restore testing with recorded results",
      "Written recovery runbook with named responsibilities",
      "Coordination with software vendors on their data guarantees",
      "Clear boundaries: each software vendor remains responsible for the guarantees of its own product",
    ],
    approachHeading: "How we work",
    approach: [
      { title: "Map what matters", text: "We list the systems and information your business needs to keep operating, and where each one lives." },
      { title: "Protect and test", text: "We put backups in place, agree a schedule and test restores to confirm what works and how long it takes." },
      { title: "Document and maintain", text: "We record the recovery steps, review them as systems change and keep the test log current." },
    ],
    faqs: [
      {
        question: "Does cloud software back itself up?",
        answer:
          "Not always in the way you would expect. Many platforms provide only limited retention. We check what your providers actually protect and fill the gaps where needed.",
      },
      {
        question: "How often should we test a restore?",
        answer: "We agree a schedule with you and record each test, so you know what was restored and how long it took.",
      },
      {
        question: "Who is responsible for vendor-held data?",
        answer:
          "Each software vendor remains responsible for the guarantees of its own product. We coordinate with them and make sure your backup plan covers what is in your control.",
      },
    ],
    related: ["managed-it", "cybersecurity", "microsoft-365"],
    relatedIndustries: [
      { href: "/healthcare", label: "Healthcare & dental" },
      { href: "/professional-services", label: "Professional services" },
      { href: "/sports-clubs", label: "Sports & athletic clubs" },
    ],
  },
]

export function getService(slug: string) {
  return services.find((service) => service.slug === slug)
}
