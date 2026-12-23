import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, FileCheck2, Loader2, MapPin } from 'lucide-react';
import { getPublicAssetUrl } from '../lib/assets';
import type { ProfileData, SocialLink } from '../types/cv';

interface HeroProps {
  profile: ProfileData;
  socialLinks: SocialLink[];
  onDownloadCv: () => void;
  isGeneratingPdf: boolean;
}

export function Hero({
  profile,
  socialLinks,
  onDownloadCv,
  isGeneratingPdf
}: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const photoUrl = getPublicAssetUrl(profile.photo);

  return (
    <section
      id="inicio"
      className="border-b border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F4F4F5] px-3 py-1 text-xs font-medium text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#141414] dark:text-[#FAFAFA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA]" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              {profile.fullName}
            </h1>

            <p className="mt-4 text-xl font-medium tracking-tight text-[#0A0A0A] dark:text-[#E4E4E7] sm:text-2xl">
              {profile.headline}
            </p>

            <p className="mt-2 font-mono text-xs tracking-wider text-[#52525B] uppercase dark:text-[#A1A1AA]">
              {profile.subheadline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA] sm:text-lg">
              {profile.heroIntro}
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{profile.location}</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDownloadCv}
                disabled={isGeneratingPdf}
                className="inline-flex items-center gap-2.5 rounded-md bg-[#0A0A0A] px-5 py-3 text-sm font-medium text-white transition-all hover:opacity-90 active:scale-[0.99] disabled:cursor-wait disabled:opacity-60 dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
              >
                {isGeneratingPdf ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4" />
                )}
                <span>
                  {isGeneratingPdf ? 'Generando CV en A4...' : 'Descargar CV en PDF (A4)'}
                </span>
              </button>

              <a
                href="#formacion"
                className="inline-flex items-center gap-2 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5] dark:border-[#27272A] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:bg-[#1F1F23]"
              >
                <FileCheck2 className="h-4 w-4" />
                <span>Ver títulos y certificados</span>
              </a>
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#E4E4E7] pt-6 dark:border-[#27272A]">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-xs font-medium text-[#52525B] transition-colors hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
                  >
                    <span>{link.label}</span>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] p-3 dark:border-[#27272A] dark:bg-[#141414]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#0A0A0A]">
                {!imageError ? (
                  <img
                    src={photoUrl}
                    alt={`Retrato editorial de ${profile.fullName}`}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top grayscale contrast-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full border border-[#0A0A0A] font-mono text-2xl font-semibold text-[#0A0A0A] dark:border-[#FAFAFA] dark:text-[#FAFAFA]">
                      {profile.initials}
                    </span>
                    <span className="font-mono text-xs tracking-widest text-[#52525B] uppercase dark:text-[#A1A1AA]">
                      {profile.shortName}
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] tracking-wider text-[#52525B] uppercase dark:text-[#A1A1AA]">
                <span>{profile.photoBadgeLeft ?? 'PERFIL HÍBRIDO'}</span>
                <span>{profile.photoBadgeRight ?? 'ING · DOCENCIA'}</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 grid grid-cols-2 gap-4 border-t border-[#E4E4E7] pt-8 dark:border-[#27272A] lg:grid-cols-4"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] p-4 dark:border-[#27272A] dark:bg-[#141414]"
            >
              <div className="text-2xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA] sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-[#52525B] dark:text-[#A1A1AA]">
                {metric.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
