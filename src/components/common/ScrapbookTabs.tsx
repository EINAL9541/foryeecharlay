import { motion } from 'framer-motion';
import { BookHeart, Camera, Gift, Mail } from 'lucide-react';

export type TabId = 'story' | 'memories' | 'letter' | 'gift';

interface TabConfig {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: typeof BookHeart;
}

const TABS: TabConfig[] = [
  {
    id: 'story',
    label: 'Our Story',
    shortLabel: 'Story',
    icon: BookHeart,
  },
  {
    id: 'memories',
    label: 'Memory Lane',
    shortLabel: 'Photos',
    icon: Camera,
  },
  {
    id: 'letter',
    label: 'Love Letter',
    shortLabel: 'Letter',
    icon: Mail,
  },
  {
    id: 'gift',
    label: 'Pick Your Gift',
    shortLabel: 'Gift',
    icon: Gift,
  },
];

interface ScrapbookTabsProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

/**
 * Mobile-first notebook folder tabs: equal 4-column thumb targets on phones,
 * classic centered folder tabs on tablet/desktop.
 */
export function ScrapbookTabs({ activeTab, onSelectTab }: ScrapbookTabsProps) {
  return (
    <nav
      aria-label="Scrapbook sections"
      className="sticky top-[max(0.5rem,env(safe-area-inset-top))] z-30 mx-auto w-full px-1 sm:px-3"
    >
      <div
        role="tablist"
        aria-label="Anniversary scrapbook tabs"
        className="grid grid-cols-4 items-end gap-1 sm:flex sm:justify-center sm:gap-2"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              onClick={() => onSelectTab(tab.id)}
              className={`group relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-t-2xl border border-b-0 px-1 py-1.5 text-[11px] leading-tight font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark sm:min-h-0 sm:flex-row sm:gap-1.5 sm:px-5 sm:py-3 sm:text-sm ${
                isActive
                  ? 'z-20 -mb-px border-paper-border bg-paper text-espresso shadow-[0_-3px_10px_rgba(74,55,40,0.06)]'
                  : 'z-10 border-paper-border/80 bg-peach-soft/85 text-espresso-muted hover:bg-peach/65 hover:text-espresso'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeFolderTab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="pointer-events-none absolute inset-x-2 top-0 h-1 rounded-b-full bg-terracotta"
                />
              )}
              <Icon
                className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                  isActive
                    ? 'scale-105 text-terracotta-dark'
                    : 'text-espresso-muted/80 group-hover:scale-105'
                }`}
                aria-hidden="true"
              />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
