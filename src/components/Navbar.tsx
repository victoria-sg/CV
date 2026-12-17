import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Loader2, Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  shortName: string;
  initials: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onDownloadCv: () => void;
  isGeneratingPdf: boolean;
}

const NAV_LINKS = [
  { href: '#perfil', label: 'Perfil' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#formacion', label: 'Formación & PDFs' },
  { href: '#habilidades', label: 'Habilidades' },
  { href: '#contacto', label: 'Contacto' }
];

export function Navbar({
  shortName,
  initials,
  isDark,
  onToggleTheme,
  onDownloadCv,
  isGeneratingPdf
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-[#FAFAFA]/90 backdrop-blur-md dark:border-[#27272A] dark:bg-[#0A0A0A]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#0A0A0A] bg-[#0A0A0A] font-mono text-xs font-medium text-white transition-transform duration-200 group-hover:-translate-y-0.5 dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]">
            {initials}
          </span>
          <span className="hidden sm:inline">{shortName}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-wide text-[#52525B] transition-colors hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4E4E7] bg-[#FFFFFF] text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5] dark:border-[#27272A] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:bg-[#1F1F23]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onDownloadCv}
            disabled={isGeneratingPdf}
            className="hidden items-center gap-2 rounded-md bg-[#0A0A0A] px-3.5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60 dark:bg-[#FAFAFA] dark:text-[#0A0A0A] sm:inline-flex"
          >
            {isGeneratingPdf ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span>{isGeneratingPdf ? 'Generando...' : 'CV A4'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E4E4E7] bg-[#FFFFFF] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#141414] dark:text-[#FAFAFA] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#E4E4E7] bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#0A0A0A] md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Navegación móvil">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-[#0A0A0A] hover:bg-[#F4F4F5] dark:text-[#FAFAFA] dark:hover:bg-[#141414]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadCv();
                }}
                disabled={isGeneratingPdf}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#0A0A0A] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-60 dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
              >
                {isGeneratingPdf ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                <span>{isGeneratingPdf ? 'Generando CV en A4...' : 'Descargar CV (A4)'}</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
