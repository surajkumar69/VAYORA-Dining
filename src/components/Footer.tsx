import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { VayoraLogo } from "./VayoraLogo";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Menu", href: "/menu" },
  { label: "Signature Dishes", href: "/signature-dishes" },
  { label: "Gallery", href: "/gallery" },
  { label: "Our Services", href: "/services" },
  { label: "Gift Vouchers", href: "/gift-vouchers" },
  { label: "Reservations", href: "/reservations" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-[#c9a96e]/30 bg-[#171411] pt-18 pb-10 text-[#dfd6c8]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${RESTAURANT.brandName} Home`} className="inline-block">
              <VayoraLogo variant="footer" tone="dark" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-[1.82] text-[#bdb1a0]">
              {RESTAURANT.tagline}. A harmonious balance of warm ivory calm, deep obsidian
              intimacy, and refined vegetarian &amp; non-vegetarian Indian cuisine.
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#c9a96e]/35 bg-[#29231d] text-[#dfc38e] transition-colors hover:border-[#e5cc99] hover:bg-[#c9a96e] hover:text-[#171411]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold tracking-[0.26em] text-[#dfc38e] uppercase">
              Pages
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#bdb1a0]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-[#e5cc99]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.26em] text-[#dfc38e] uppercase">
              Opening Hours
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#bdb1a0]">
              {RESTAURANT.hours.map((h) => (
                <li key={h.days}>
                  <span className="block font-medium text-[#f7f2e9]">{h.days}</span>
                  <span className="text-xs">
                    {h.lunch === "Closed" ? h.dinner : `Lunch: ${h.lunch} · Dinner: ${h.dinner}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.26em] text-[#dfc38e] uppercase">
              Concierge
            </h3>
            <div className="mt-5 space-y-3 text-sm text-[#bdb1a0]">
              <p>
                <span className="font-medium text-[#f7f2e9]">{RESTAURANT.contact.locationName}</span>
                <br />
                {RESTAURANT.contact.addressLine1}
                <br />
                {RESTAURANT.contact.city}, {RESTAURANT.contact.country}
              </p>
              <p>
                <a href={RESTAURANT.contact.phoneHref} className="font-medium text-[#f7f2e9] transition-colors hover:text-[#e5cc99]">
                  {RESTAURANT.contact.phoneDisplay}
                </a>
                <span className="block text-[10.5px] tracking-[0.12em] text-[#a59989] uppercase">
                  Voice Calling Only
                </span>
              </p>
              <p>
                <a href={`mailto:${RESTAURANT.contact.email}`} className="transition-colors hover:text-[#e5cc99]">
                  {RESTAURANT.contact.email}
                </a>
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={RESTAURANT.contact.phoneHref}
                  className="inline-flex min-h-[42px] items-center rounded-sm bg-[#c9a96e] px-5 text-[11px] font-semibold tracking-[0.18em] text-[#171411] uppercase transition-colors hover:bg-[#e5cc99]"
                >
                  Call Now
                </a>
                <Link
                  href="/reservations"
                  className="inline-flex min-h-[42px] items-center rounded-sm border border-[#c9a96e]/50 px-4 text-[11px] font-semibold tracking-[0.16em] text-[#e5cc99] uppercase transition-colors hover:bg-white/8"
                >
                  Reserve
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="gold-rule mt-14 mb-7" aria-hidden="true" />

        <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-[#a59989] sm:flex-row sm:text-left">
          <p>&copy; 2016 VAYORA DINING. All rights reserved.</p>
          <p className="text-[11px] tracking-[0.06em]">
            Contemporary Indian Fine Dining
          </p>
          <a
            href="#main-content"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] text-[#dfc38e] uppercase transition-colors hover:text-[#f7f2e9]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
