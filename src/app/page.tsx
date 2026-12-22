import { RESTAURANT } from "@/data/restaurant";
import { VayoraExperience } from "@/components/VayoraExperience";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT.brandName,
  description: RESTAURANT.heroSubheadline,
  servesCuisine: ["Contemporary Indian", "Vegetarian", "Fine Dining"],
  priceRange: "₹₹₹₹",
  telephone: RESTAURANT.contact.phoneDisplay,
  email: RESTAURANT.contact.email,
  acceptsReservations: "True",
  image: "/images/dish-paneer-roulade.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: RESTAURANT.contact.addressLine1,
    addressLocality: RESTAURANT.contact.city,
    addressCountry: RESTAURANT.contact.country,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "12:30",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "12:00",
      closes: "23:30",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VayoraExperience />
    </>
  );
}
