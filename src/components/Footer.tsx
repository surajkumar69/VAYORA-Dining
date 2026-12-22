import { ArrowUp } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { VayoraLogo } from "./VayoraLogo";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative border-t border-[#c9a45c]/22 bg-[#060606] pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <VayoraLogo size="lg" />
            <p className="mt-4 max-w-xs text-sm leading-[1.8] text-[#a79e90]">
              {RESTAURANT.tagline}. An intimate sanctuary of slow-simmered vegetarian heritage,
              refined modern craft, and quiet gold-lit hospitality.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "Instagram", href: RESTAURANT.social.instagram, Icon: InstagramIcon },
                { label: "Facebook", href: RESTAURANT.social.facebook, Icon: FacebookIcon },
                { label: "YouTube", href: RESTAURANT.social.youtube, Icon: YoutubeIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#c9a45c]/28 text-[#c9a45c] transition-colors hover:border-[#e6cb91] hover:bg-[#c9a45c]/12 hover:text-[#e6cb91]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.26em] text-[#e6cb91] uppercase">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#a79e90]">
              {[
                { label: "Our Story", href: "#story" },
                { label: "Food Menu", href: "#menu" },
                { label: "Experiences", href: "#experiences" },
                { label: "Gallery", href: "#gallery" },
                { label: "Events & Catering", href: "#events" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#e6cb91]">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dining Hours Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.26em] text-[#e6cb91] uppercase">
              Hours
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#a79e90]">
              {RESTAURANT.hours.map((h) => (
                <li key={h.days}>
                  <span className="block font-medium text-[#f5efe4]">{h.days}</span>
                  <span className="text-xs">
                    {h.lunch === "Closed" ? h.dinner : `Lunch: ${h.lunch} | Dinner: ${h.dinner}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Concierge Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.26em] text-[#e6cb91] uppercase">
              Concierge
            </h3>
            <div className="mt-5 space-y-3 text-sm text-[#a79e90]">
              <p>
                {RESTAURANT.contact.addressLine1}
                <br />
                {RESTAURANT.contact.city}, {RESTAURANT.contact.country}
              </p>
              <p>
                <a href={RESTAURANT.contact.phoneHref} className="transition-colors hover:text-[#e6cb91]">
                  {RESTAURANT.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${RESTAURANT.contact.email}`} className="transition-colors hover:text-[#e6cb91]">
                  {RESTAURANT.contact.email}
                </a>
              </p>
              <div className="pt-2">
                <a
                  href="#reservations"
                  className="inline-flex min-h-[42px] items-center rounded-sm border border-[#c9a45c]/50 px-5 text-[11px] font-medium tracking-[0.2em] text-[#e6cb91] uppercase transition-colors hover:border-[#e6cb91] hover:bg-[#c9a45c]/12"
                >
                  Reserve a Table
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="gold-rule mt-16 mb-7" aria-hidden="true" />

        <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-[#8b8275] sm:flex-row sm:text-left">
          <p>
            &copy; {year} {RESTAURANT.brandName}. All rights reserved.
          </p>
          <p className="text-[11px] tracking-[0.06em]">
            Pure Vegetarian Fine Dining · Crafted with Patience &amp; Gold
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] text-[#c9a45c] uppercase transition-colors hover:text-[#e6cb91]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
