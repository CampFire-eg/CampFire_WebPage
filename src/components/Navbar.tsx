import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { site } from '../config/site';
import { navLinks } from '../data/content';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#10211D]/95 border-b border-white/10 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={handleLinkClick}
          className="flex items-center gap-2.5 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88B44] rounded-lg"
        >
          <img
            src={site.logoPath}
            alt="CAMPFIRE logo"
            className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
          />
          <span className="font-display text-xl font-semibold tracking-[0.06em] text-[#F7F3EC] sm:text-2xl">
            CAMPFIRE
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#F7F3EC]/85 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88B44] rounded px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#waitlist"
            className="inline-flex items-center justify-center rounded-full bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E88B44] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10211D] focus-visible:ring-[#E88B44]"
          >
            Join Early Access
          </a>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#F7F3EC] transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88B44] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile"
          className="border-t border-white/10 bg-[#10211D] px-4 pb-6 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-3 text-base font-medium text-[#F7F3EC]/90 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#waitlist"
              onClick={handleLinkClick}
              className="mt-3 inline-flex items-center justify-center rounded-full bg-[#D96B27] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E88B44]"
            >
              Join Early Access
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
