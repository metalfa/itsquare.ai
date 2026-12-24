import { serviceLinks, site } from "@/lib/site"

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: "ITSquare.ai",
  url: site.url,
  logo: `${site.url}/logo.png`,
  image: `${site.url}/og-image.png`,
  description:
    "Founder-led managed IT services and cybersecurity for small and mid-sized businesses in Chicago, including sports and athletic clubs.",
  email: site.email,
  telephone: "+1-773-837-3043",
  areaServed: [
    { "@type": "City", name: "Chicago, IL" },
    { "@type": "Country", name: "United States" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chicago",
    addressRegion: "IL",
    addressCountry: "US",
  },
  founder: {
    "@type": "Person",
    name: site.founder,
    jobTitle: "Founder",
  },
  knowsAbout: [
    "Managed IT services",
    "Small business cybersecurity",
    "Microsoft 365",
    "Network and Wi-Fi management",
    "IT automation",
    "Backup and recovery",
    "IT for sports and athletic clubs",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "ITSquare services",
    itemListElement: serviceLinks.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.label,
        url: `${site.url}${service.href}`,
      },
    })),
  },
}

export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string
  description: string
  path: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: {
      "@type": "ProfessionalService",
      name: site.name,
      url: site.url,
    },
    areaServed: [
      { "@type": "City", name: "Chicago, IL" },
      { "@type": "Country", name: "United States" },
    ],
  }
}
