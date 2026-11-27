import React, { useState, useEffect, useRef } from 'react';

const NAV_GROUPS = [
  {
    label: 'Company',
    href: 'https://www.cynbit.in/#about',
    items: [
      { label: 'About Us', href: 'https://www.cynbit.in/#about' },
      { label: 'Core Team', href: 'https://www.cynbit.in/#team' },
      { label: 'Our Services', href: 'https://www.cynbit.in/services' },
      { label: 'Product Suite', href: 'https://www.cynbit.in/products' },
      { label: 'Student Internship', href: 'https://www.cynbit.in/internship' },
    ],
  },
  {
    label: 'Expertise',
    href: 'https://www.cynbit.in/services',
    items: [
      { label: 'AI Automation', href: 'https://www.cynbit.in/services#ai', desc: 'LLM & Agents' },
      { label: 'Software Dev', href: 'https://www.cynbit.in/services#dev', desc: 'Web & Mobile' },
      { label: 'Cloud Systems', href: 'https://www.cynbit.in/services#cloud', desc: 'AWS & Azure' },
      { label: 'Technical SEO', href: 'https://www.cynbit.in/services#seo', desc: 'Search Growth' },
    ],
  },
  {
    label: 'BitElevate',
    href: 'https://www.cynbit.in/bitelevate',
    items: [
      { label: 'BitElevate Program', href: 'https://www.cynbit.in/bitelevate' },
      { label: 'Curriculum', href: 'https://www.cynbit.in/bitelevate#curriculum' },
      { label: 'Certifications', href: 'https://www.cynbit.in/bitelevate#certifications' },
      { label: 'Join the Program', href: 'https://www.cynbit.in/bitelevate#apply' },
    ],
  },
];

const NAV_SIMPLE = [
  { label: 'Blog', href: 'https://www.cynbit.in/blog' },
  { label: 'Contact', href: '#contact-form', active: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleEnter = (label) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpenDropdown(label);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] border-b backdrop-blur-md transition-all duration-200 ${
        scrolled
          ? 'border-gray-900/[0.06] bg-white/95 shadow-[0_2px_20px_rgba(15,23,42,0.06)]'
          : 'border-transparent bg-white/85'
      }`}
      onMouseLeave={handleLeave}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-6 px-4 sm:h-20 sm:px-6">
        <a
          href="https://www.cynbit.in"
          className="flex shrink-0 items-center no-underline"
          target="_blank"
          rel="noreferrer"
        >
          <img src="/logo.svg" alt="Cynbit Technologies" className="h-[34px] w-auto sm:h-10" />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_GROUPS.map((group) => {
            const isOpen = openDropdown === group.label;
            return (
              <div
                key={group.label}
                className="group relative"
                onMouseEnter={() => handleEnter(group.label)}
              >
                <a
                  href={group.href}
                  className="relative inline-flex cursor-pointer items-center gap-1 px-4 py-2.5 text-[13px] font-bold uppercase tracking-[0.1em] text-gray-800 no-underline transition-colors duration-150 hover:text-cynbit-700"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{group.label}</span>
                  <span className="material-symbols-outlined !text-[16px] transition-transform duration-150 group-hover:rotate-180">
                    expand_more
                  </span>
                </a>

                <div
                  className={`absolute left-1/2 top-full z-[100] min-w-[260px] -translate-x-1/2 rounded-[14px] border border-gray-900/[0.06] bg-white p-2 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)] transition-all duration-200 ${
                    isOpen
                      ? 'pointer-events-auto visible translate-y-0 opacity-100'
                      : 'pointer-events-none invisible translate-y-2 opacity-0'
                  }`}
                  onMouseEnter={() => handleEnter(group.label)}
                >
                  <div>
                    {group.items.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="group/item flex items-center gap-2.5 rounded-[10px] px-3.5 py-3 text-gray-900 no-underline transition-colors duration-150 hover:bg-cynbit-700/10"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span className="text-sm font-semibold">{item.label}</span>
                        {item.desc && (
                          <span className="ml-auto mr-1 text-xs text-gray-400">{item.desc}</span>
                        )}
                        <span className="material-symbols-outlined !text-[16px] -translate-x-1 text-cynbit-700 opacity-0 transition-all duration-150 group-hover/item:translate-x-0 group-hover/item:opacity-100">
                          arrow_forward
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}

          {NAV_SIMPLE.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative inline-flex cursor-pointer items-center gap-1 px-4 py-2.5 text-[13px] font-bold uppercase tracking-[0.1em] no-underline transition-colors duration-150 hover:text-cynbit-700 ${
                link.active ? 'text-cynbit-700' : 'text-gray-800'
              }`}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            >
              <span>{link.label}</span>
              {link.active && (
                <span className="absolute bottom-0 left-1/2 h-[3px] w-8 -translate-x-1/2 rounded-sm bg-cynbit-700" />
              )}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <a
            href="https://www.cynbit.in/contact"
            className="inline-flex items-center justify-center rounded-full bg-cynbit-700 px-7 py-3 text-[13px] font-bold uppercase tracking-[0.08em] text-white no-underline shadow-[0_6px_20px_-6px_rgba(15,118,110,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cynbit-600 hover:shadow-[0_10px_28px_-6px_rgba(15,118,110,0.55)]"
            target="_blank"
            rel="noreferrer"
          >
            Join Us
          </a>
        </div>

        <button
          type="button"
          className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-[10px] border border-gray-900/10 bg-white text-gray-900 transition-colors hover:bg-slate-50 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="material-symbols-outlined !text-[22px]">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-gray-900/[0.06] bg-white sm:max-h-[calc(100vh-80px)] lg:hidden">
          <nav className="flex flex-col px-5 pb-6 pt-3">
            {NAV_GROUPS.map((group) => {
              const isExpanded = mobileExpanded === group.label;
              return (
                <div key={group.label} className="flex flex-col">
                  <button
                    type="button"
                    className={`flex w-full cursor-pointer items-center justify-between border-b border-gray-900/[0.06] bg-transparent px-1 py-3.5 text-sm font-bold uppercase tracking-[0.08em] transition-colors ${
                      isExpanded ? 'text-cynbit-700' : 'text-gray-900 hover:text-cynbit-700'
                    }`}
                    onClick={() => setMobileExpanded(isExpanded ? null : group.label)}
                  >
                    <span>{group.label}</span>
                    <span
                      className={`material-symbols-outlined !text-[18px] transition-transform duration-150 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isExpanded && (
                    <div className="flex flex-col pb-2 pl-4 pt-1">
                      {group.items.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          className="flex items-center justify-between border-b border-gray-900/[0.06] px-1 py-2.5 text-[13px] font-medium text-gray-600 no-underline transition-colors hover:text-cynbit-700"
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setMenuOpen(false)}
                        >
                          {item.label}
                          <span className="material-symbols-outlined !text-[16px]">
                            chevron_right
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {NAV_SIMPLE.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`flex w-full items-center justify-between border-b border-gray-900/[0.06] px-1 py-3.5 text-sm font-bold uppercase tracking-[0.08em] no-underline transition-colors hover:text-cynbit-700 ${
                  link.active ? 'text-cynbit-700' : 'text-gray-900'
                }`}
                onClick={() => setMenuOpen(false)}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                <span>{link.label}</span>
                <span className="material-symbols-outlined !text-[18px]">chevron_right</span>
              </a>
            ))}

            <a
              href="https://www.cynbit.in/contact"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-cynbit-700 px-6 py-3.5 text-[13px] font-bold uppercase tracking-[0.08em] text-white no-underline"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Join Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
