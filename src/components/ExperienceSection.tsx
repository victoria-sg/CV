import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Code2, ExternalLink, Layers, MapPin, Store } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import type { ExperienceCategory, ExperienceData } from '../types/cv';

interface ExperienceSectionProps {
  data: ExperienceData;
}

type FilterOption = 'all' | ExperienceCategory;

export function ExperienceSection({ data }: ExperienceSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  useEffect(() => {
    setActiveFilter('all');
  }, [data]);

  const counts = useMemo(
    () => ({
      all: data.items.length,
      service: data.items.filter((i) => i.category === 'service').length,
      engineering: data.items.filter((i) => i.category === 'engineering').length,
      teaching: data.items.filter((i) => i.category === 'teaching').length
    }),
    [data.items]
  );

  const filterTabs = useMemo(() => {
    const hasService = counts.service > 0;
    const allTabs: { id: FilterOption; label: string }[] = [
      { id: 'all', label: 'Toda la trayectoria' },
      { id: 'service', label: 'Atención al Cliente' },
      {
        id: 'engineering',
        label: hasService ? 'Soporte y Sistemas' : 'Ingeniería de Software'
      },
      { id: 'teaching', label: hasService ? 'Comunicación y Docencia' : 'Docencia y Mentoría' }
    ];
    return allTabs.filter((tab) => tab.id === 'all' || counts[tab.id] > 0);
  }, [counts]);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') {
      return data.items;
    }
    return data.items.filter((item) => item.category === activeFilter);
  }, [activeFilter, data.items]);

  return (
    <section
      id="experiencia"
      className="border-t border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#0F0F0F]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          number={data.sectionNumber}
          title={data.sectionTitle}
          subtitle={data.sectionSubtitle}
        />

        <div
          role="tablist"
          aria-label="Filtrar experiencia profesional"
          className="mb-10 inline-flex flex-wrap gap-2 rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] p-1.5 dark:border-[#27272A] dark:bg-[#141414]"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  isActive
                    ? 'text-white dark:text-[#0A0A0A]'
                    : 'text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="experience-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-[#0A0A0A] dark:bg-[#FAFAFA]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {tab.id === 'all' && <Layers className="h-3.5 w-3.5" />}
                  {tab.id === 'service' && <Store className="h-3.5 w-3.5" />}
                  {tab.id === 'engineering' && <Code2 className="h-3.5 w-3.5" />}
                  {tab.id === 'teaching' && <BookOpen className="h-3.5 w-3.5" />}
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] ${
                      isActive
                        ? 'text-white/75 dark:text-[#0A0A0A]/70'
                        : 'text-[#52525B] dark:text-[#A1A1AA]'
                    }`}
                  >
                    ({counts[tab.id]})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] p-6 transition-colors hover:border-[#0A0A0A]/40 dark:border-[#27272A] dark:bg-[#141414] dark:hover:border-[#FAFAFA]/40 sm:p-7"
              >
                <div className="flex flex-col gap-3 border-b border-[#E4E4E7] pb-4 dark:border-[#27272A] sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 font-mono text-[11px] font-medium uppercase ${
                          item.category === 'engineering' || item.category === 'service'
                            ? 'bg-[#0A0A0A] text-white dark:bg-[#FAFAFA] dark:text-[#0A0A0A]'
                            : 'border border-[#0A0A0A] text-[#0A0A0A] dark:border-[#FAFAFA] dark:text-[#FAFAFA]'
                        }`}
                      >
                        {item.category === 'service' ? (
                          <Store className="h-3 w-3" />
                        ) : item.category === 'engineering' ? (
                          <Code2 className="h-3 w-3" />
                        ) : (
                          <BookOpen className="h-3 w-3" />
                        )}
                        {item.categoryLabel}
                      </span>
                      {item.current && (
                        <span className="font-mono text-[11px] font-medium text-[#52525B] uppercase dark:text-[#A1A1AA]">
                          · Actual
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-xl">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#27272A] dark:text-[#D4D4D8]">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 text-xs text-[#52525B] dark:text-[#A1A1AA] sm:items-end">
                    <span className="font-mono font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#27272A] dark:text-[#D4D4D8]">
                  {item.summary}
                </p>

                {item.achievements.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {item.achievements.map((achievement, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA]" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {(item.tags.length > 0 || item.link) && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    {item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] text-[#52525B] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#A1A1AA]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {item.link && (
                      <a
                        href={item.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#0A0A0A] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white dark:border-[#FAFAFA] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
                      >
                        <span>{item.link.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
