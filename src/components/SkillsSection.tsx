import { BookOpen, Briefcase, ClipboardCheck, Code2, Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import type { CvProfileKey, SkillGroup, SkillsData } from '../types/cv';

interface SkillsSectionProps {
  data: SkillsData;
  profileKey?: CvProfileKey;
}

interface SkillColumnProps {
  title: string;
  groups: SkillGroup[];
  icon: 'code' | 'teaching' | 'service' | 'checklist';
}

function SkillColumn({ title, groups, icon }: SkillColumnProps) {
  return (
    <div className="rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] p-6 dark:border-[#27272A] dark:bg-[#141414] sm:p-7">
      <div className="flex items-center gap-2.5 border-b border-[#E4E4E7] pb-4 dark:border-[#27272A]">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0A0A0A] text-white dark:bg-[#FAFAFA] dark:text-[#0A0A0A]">
          {icon === 'code' && <Code2 className="h-4 w-4" />}
          {icon === 'teaching' && <BookOpen className="h-4 w-4" />}
          {icon === 'service' && <Briefcase className="h-4 w-4" />}
          {icon === 'checklist' && <ClipboardCheck className="h-4 w-4" />}
        </span>
        <h3 className="text-lg font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
          {title}
        </h3>
      </div>

      <StaggerContainer className="mt-5 space-y-5">
        {groups.map((group) => (
          <StaggerItem key={group.group}>
            <h4 className="font-mono text-xs font-medium tracking-wider text-[#52525B] uppercase dark:text-[#A1A1AA]">
              {group.group}
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-1 text-xs font-medium text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}

export function SkillsSection({ data, profileKey = 'default' }: SkillsSectionProps) {
  const isAtencion = profileKey === 'atencion';
  return (
    <section
      id="habilidades"
      className="border-t border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#0F0F0F]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          number={data.sectionNumber}
          title={data.sectionTitle}
          subtitle={data.sectionSubtitle}
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <SkillColumn
              title={data.technicalTitle}
              groups={data.technical}
              icon={isAtencion ? 'service' : 'code'}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <SkillColumn
              title={data.pedagogicalTitle}
              groups={data.pedagogical}
              icon={isAtencion ? 'checklist' : 'teaching'}
            />
          </Reveal>
        </div>

        <Reveal className="mt-8 rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] p-6 dark:border-[#27272A] dark:bg-[#141414] sm:p-7">
          <div className="flex items-center gap-2.5">
            <Languages className="h-4 w-4 text-[#0A0A0A] dark:text-[#FAFAFA]" />
            <h3 className="text-base font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
              {data.languagesTitle}
            </h3>
          </div>

          <div
            className={`mt-5 grid gap-5 ${
              data.languages.length === 1
                ? 'max-w-sm'
                : data.languages.length === 2
                  ? 'sm:grid-cols-2'
                  : 'sm:grid-cols-3'
            }`}
          >
            {data.languages.map((lang) => (
              <div key={lang.name} className="space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                    {lang.name}
                  </span>
                  <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    {lang.level}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E4E4E7] dark:bg-[#27272A]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.level}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA]"
                  />
                </div>
                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">{lang.proficiency}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
