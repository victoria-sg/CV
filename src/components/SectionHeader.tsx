import { Reveal } from './MotionPrimitives';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <Reveal className="mb-10 border-b border-[#E4E4E7] pb-6 dark:border-[#27272A] sm:mb-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#52525B] uppercase dark:text-[#A1A1AA]">
            {number} / SECCIÓN
          </span>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-3xl">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="max-w-md text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}
