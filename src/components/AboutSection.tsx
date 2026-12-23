import { Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import type { ProfileData } from '../types/cv';

interface AboutSectionProps {
  profile: ProfileData;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="perfil" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeader
        number="01"
        title={profile.summaryTitle}
        subtitle={
          profile.summarySubtitle ??
          'Integración continua entre la práctica profesional de software y la pedagogía en educación superior.'
        }
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="space-y-4 lg:col-span-7">
          {profile.summaryParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-[#27272A] dark:text-[#D4D4D8]"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        <StaggerContainer className="grid gap-4 lg:col-span-5">
          {profile.pillars.map((pillar) => (
            <StaggerItem
              key={pillar.tag}
              className="rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] p-6 transition-colors hover:border-[#0A0A0A]/40 dark:border-[#27272A] dark:bg-[#141414] dark:hover:border-[#FAFAFA]/40"
            >
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#52525B] uppercase dark:text-[#A1A1AA]">
                {pillar.tag}
              </span>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {pillar.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
