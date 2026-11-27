import React from 'react';

const EXPLORE = [
  { label: 'About Us', href: 'https://www.cynbit.in/#about' },
  { label: 'Core Team', href: 'https://www.cynbit.in/#team' },
  { label: 'Our Services', href: 'https://www.cynbit.in/services' },
  { label: 'Product Suite', href: 'https://www.cynbit.in/products' },
  { label: 'Student Internship', href: 'https://www.cynbit.in/internship' },
];

const IMPACT = [
  { label: 'Social Initiatives', href: 'https://www.cynbit.in/impact' },
  { label: 'Expert Blog', href: 'https://www.cynbit.in/blog' },
  { label: 'Privacy Policy', href: 'https://www.cynbit.in/privacy' },
  { label: 'Contact Support', href: 'https://www.cynbit.in/contact' },
];

/* SVG brand icons for social media */
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[25px] w-[25px]">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[25px] w-[25px]">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[25px] w-[25px]">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[25px] w-[25px]">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/cynbit', Icon: LinkedInIcon },
  { label: 'Instagram', href: 'https://www.instagram.com/cynbit', Icon: InstagramIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/cynbit', Icon: FacebookIcon },
  { label: 'X', href: 'https://twitter.com/cynbit', Icon: XIcon },
];

export default function Footer() {
  return (
    <footer className="bg-[#f0f7f7] text-gray-700">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">

        {/* Main grid */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.6fr] lg:gap-10 lg:py-16">

          {/* Col 1 — Brand + socials + contact */}
          <div className="flex flex-col gap-7">
            {/* Logo */}
            <img
              src="/logo.svg"
              alt="Cynbit Technologies"
              className="h-11 w-auto -ml-2"
            />

            {/* Social icons */}
            <div className="flex items-center gap-4">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="text-gray-500 transition-colors duration-150 hover:text-cynbit-700"
                >
                  <Icon />
                </a>
              ))}
            </div>

            {/* Email */}
            <a
              href="mailto:opportunities@cynbit.in"
              className="inline-flex items-center gap-2.5 text-sm text-gray-600 no-underline transition-colors hover:text-cynbit-700"
            >
              <span className="material-symbols-outlined !text-[18px] text-cynbit-700">alternate_email</span>
              opportunities@cynbit.in
            </a>

            {/* Phone numbers */}
            <div className="flex flex-col gap-1.5">
              {['+91 89479 62667', '+91 78912 09777', '+91 83023 37367'].map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-gray-700 no-underline transition-colors hover:text-cynbit-700"
                >
                  {num === '+91 89479 62667' && (
                    <span className="material-symbols-outlined !text-[18px] text-cynbit-700">call</span>
                  )}
                  {num !== '+91 89479 62667' && <span className="ml-[26px]" />}
                  {num}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Explore */}
          <div>
            <h3 className="mb-5 text-[14px] font-bold uppercase tracking-[0.14em] text-cynbit-700">
              Explore
            </h3>
            <ul className="flex list-none flex-col gap-3 p-0">
              {EXPLORE.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-gray-600 no-underline transition-colors duration-150 hover:text-cynbit-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Impact */}
          <div>
            <h3 className="mb-5 text-[14px] font-bold uppercase tracking-[0.14em] text-cynbit-700">
              Impact
            </h3>
            <ul className="flex list-none flex-col gap-3 p-0">
              {IMPACT.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-gray-600 no-underline transition-colors duration-150 hover:text-cynbit-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Stay Connected */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[14px] font-bold uppercase tracking-[0.14em] text-cynbit-700">
              Stay Connected
            </h3>

            {/* Newsletter card */}
            <div className="rounded-2xl bg-white p-5 shadow-[0_2px_16px_rgba(15,23,42,0.08)] ring-1 ring-gray-900/[0.06]">
              <p className="mb-1 text-[14px] font-bold text-gray-900">Subscribe to our Briefing</p>
              <p className="mb-4 text-[13px] leading-[1.6] text-gray-500">
                Join 25k+ architects receiving our weekly technical and strategic deep-dives.
              </p>
              <a
                href="https://www.cynbit.in/newsletter"
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0a3d38] py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-white no-underline transition-all duration-200 hover:bg-[#0d4f49]"
              >
                Join the Newsletter
                <span className="material-symbols-outlined !text-[18px]">arrow_forward</span>
              </a>
            </div>

            {/* Headquarters card */}
            <div className="rounded-2xl bg-[#e8f4f4] p-5 ring-1 ring-gray-900/[0.05]">
              <p className="mb-2.5 text-[9px] font-black uppercase tracking-[0.18em] text-cynbit-700">
                Headquarters
              </p>
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined !text-[15px] mt-0.5 shrink-0 text-cynbit-700">location_on</span>
                <div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=32%2F115+Pratap+Nagar+Jaipur+RJ+302033"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-[13px] font-bold leading-[1.4] text-cynbit-700 no-underline hover:underline"
                  >
                    32/115 Pratap Nagar, Jaipur
                  </a>
                  <span className="text-[12px] text-gray-500">Rajasthan, 302033</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-3 px-4 py-5 sm:flex-row sm:items-center sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.12em] text-gray-400">
            © {new Date().getFullYear()} Cynbit Technologies. Engineered for Optimism.
          </p>
          <div className="flex gap-6">
            {['Terms', 'Cookies', 'Navigation'].map((item) => (
              <a
                key={item}
                href={`https://www.cynbit.in/${item.toLowerCase()}`}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] uppercase tracking-[0.12em] text-gray-400 no-underline transition-colors hover:text-cynbit-700"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
