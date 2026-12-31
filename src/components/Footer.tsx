import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { site } from '../config/site';
import { footerContent } from '../data/content';

export function Footer() {
  const links = [
    {
      label: 'LinkedIn',
      href: site.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      href: site.githubUrl,
      icon: Github,
      external: true,
    },
    {
      label: 'WhatsApp',
      href: site.whatsappUrl,
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${site.email}`,
      icon: Mail,
      external: false,
    },
  ] as const;

  return (
    <footer className="bg-[#10211D] text-[#F7F3EC]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88B44]"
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
            <p className="mt-3 text-sm text-[#F7F3EC]/72">
              {footerContent.tagline}
            </p>
          </div>

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2 rounded-md px-1 py-1 text-sm font-medium text-[#F7F3EC]/80 transition-colors hover:text-[#FFD29D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88B44]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        <p className="pt-6 text-xs text-[#F7F3EC]/55">
          &copy; {new Date().getFullYear()} CAMPFIRE. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
