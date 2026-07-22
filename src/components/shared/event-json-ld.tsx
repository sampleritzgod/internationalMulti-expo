import { SITE } from "@/lib/constants";

/** JSON-LD for rich search results on the home page. */
export function EventJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: SITE.name,
    description: SITE.tagline,
    startDate: "2026-08-16",
    endDate: "2026-08-18",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Expo Grounds, Ghazipur",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ghazipur",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: SITE.shortName,
      email: SITE.email,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
