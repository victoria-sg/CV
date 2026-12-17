import { ArrowUp } from 'lucide-react';

interface FooterProps {
  fullName: string;
}

export function Footer({ fullName }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#0A0A0A]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-[#52525B] dark:text-[#A1A1AA] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <span className="font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">{fullName}</span>
          <span> · {currentYear} · Currículum Vitae Editorial</span>
        </div>

        <a
          href="#inicio"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase transition-colors hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA]"
        >
          <span>Volver arriba</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
