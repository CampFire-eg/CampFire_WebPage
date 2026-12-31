import { PackageCheck, ShieldCheck, WifiOff } from 'lucide-react';
import { factStripItems } from '../data/content';

const iconMap = {
  'wifi-off': WifiOff,
  'shield-check': ShieldCheck,
  'package-check': PackageCheck,
} as const;

export function FactStrip() {
  return (
    <section
      aria-label="Key highlights"
      className="border-t border-white/10 bg-[#10211D] text-[#F7F3EC]"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {factStripItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <li
                key={item.id}
                className="flex items-center justify-start gap-3 sm:justify-center"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/8 text-[#E88B44]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium tracking-wide text-[#F7F3EC]/92">
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
