import { createFileRoute } from "@tanstack/react-router";
import { CustomCursor } from "@/components/site/CustomCursor";
import { GrainOverlay } from "@/components/site/GrainOverlay";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { MenuShowcase } from "@/components/site/MenuShowcase";
import { StorySection } from "@/components/site/StorySection";
import { Reservations } from "@/components/site/Reservations";
import { Testimonials } from "@/components/site/Testimonials";
import { SiteFooter } from "@/components/site/SiteFooter";
import { RESTAURANT } from "@/lib/restaurant";

const TITLE = "Ember & Ash — Wood-Fire Basque Grill in Portland";
const DESCRIPTION =
  "Basque-inspired live-fire cooking in Portland's Pearl District. Dry-aged rib chop, whole turbot over oak coals, and a hearth counter worth booking.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <CustomCursor />
      <GrainOverlay />
      <Header />
      <main>
        <Hero />
        <MenuShowcase />
        <StorySection />
        <Reservations />
        <Testimonials />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            name: RESTAURANT.name,
            servesCuisine: RESTAURANT.cuisine,
            telephone: RESTAURANT.phone,
            email: RESTAURANT.email,
            priceRange: "$$$",
            address: {
              "@type": "PostalAddress",
              streetAddress: "412 NW Flanders St",
              addressLocality: "Portland",
              addressRegion: "OR",
              postalCode: "97209",
              addressCountry: "US",
            },
            openingHours: ["Tu-Th 17:30-22:00", "Fr-Sa 17:00-23:30", "Su 17:00-21:00"],
          }),
        }}
      />
    </>
  );
}
