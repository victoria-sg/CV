import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import type { ContactData } from '../types/cv';

interface ContactSectionProps {
  data: ContactData;
  onDownloadCv: () => void;
  isGeneratingPdf: boolean;
}

export function ContactSection({
  data,
  onDownloadCv,
  isGeneratingPdf
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${data.email}`;
    }
  };

  return (
    <section
      id="contacto"
      className="border-t border-[#E4E4E7] bg-[#FAFAFA] dark:border-[#27272A] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          number={data.sectionNumber}
          title={data.sectionTitle}
          subtitle={data.sectionSubtitle}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] p-6 dark:border-[#27272A] dark:bg-[#141414] sm:p-8 lg:col-span-7">
            <span className="font-mono text-xs tracking-wider text-[#52525B] uppercase dark:text-[#A1A1AA]">
              Canales directos
            </span>

            <div className="mt-5 space-y-4">
              <div className="flex flex-col justify-between gap-3 rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] p-4 dark:border-[#27272A] dark:bg-[#0A0A0A] sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#0A0A0A] dark:text-[#FAFAFA]" />
                  <div>
                    <p className="font-mono text-[11px] text-[#52525B] uppercase dark:text-[#A1A1AA]">
                      Correo electrónico
                    </p>
                    <a
                      href={`mailto:${data.email}`}
                      className="text-sm font-medium text-[#0A0A0A] hover:underline dark:text-[#FAFAFA]"
                    >
                      {data.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#E4E4E7] dark:border-[#27272A] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:bg-[#27272A]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] p-4 dark:border-[#27272A] dark:bg-[#0A0A0A]">
                  <Phone className="h-4 w-4 shrink-0 text-[#0A0A0A] dark:text-[#FAFAFA]" />
                  <div>
                    <p className="font-mono text-[11px] text-[#52525B] uppercase dark:text-[#A1A1AA]">
                      Teléfono
                    </p>
                    <p className="text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                      {data.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] p-4 dark:border-[#27272A] dark:bg-[#0A0A0A]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#0A0A0A] dark:text-[#FAFAFA]" />
                  <div>
                    <p className="font-mono text-[11px] text-[#52525B] uppercase dark:text-[#A1A1AA]">
                      Ubicación
                    </p>
                    <p className="text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                      {data.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#E4E4E7] pt-5 dark:border-[#27272A]">
              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">{data.availabilityNote}</p>

              {data.socialLinks.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {data.socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#F4F4F5] px-3 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="flex flex-col justify-between rounded-xl border border-[#0A0A0A] bg-[#0A0A0A] p-6 text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A] sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="font-mono text-xs tracking-wider text-white/70 uppercase dark:text-[#0A0A0A]/70">
                Formato A4 editorial
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                {data.ctaTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80 dark:text-[#0A0A0A]/80">
                {data.ctaDescription}
              </p>
            </div>

            <button
              type="button"
              onClick={onDownloadCv}
              disabled={isGeneratingPdf}
              className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70 dark:bg-[#0A0A0A] dark:text-white"
            >
              {isGeneratingPdf ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              <span>
                {isGeneratingPdf ? 'Construyendo documento A4...' : 'Descargar CV en PDF (A4)'}
              </span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
