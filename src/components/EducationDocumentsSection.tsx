import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BadgeCheck,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Image as ImageIcon
} from 'lucide-react';
import { getPublicAssetUrl } from '../lib/assets';
import { Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import type { DocumentCategory, DocumentItem, DocumentsData, EducationData } from '../types/cv';

interface EducationDocumentsSectionProps {
  education: EducationData;
  documents: DocumentsData;
  onSelectDocument: (doc: DocumentItem) => void;
}

type DocFilter = 'all' | DocumentCategory;

const ALL_DOC_FILTERS: { id: DocFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'degree', label: 'Títulos' },
  { id: 'certification', label: 'Certificaciones' },
  { id: 'honor', label: 'Reconocimientos' },
  { id: 'teaching', label: 'Docencia' }
];

function isImagePath(filePath: string): boolean {
  return /\.(jpe?g|png|webp|gif)$/i.test(filePath);
}

export function EducationDocumentsSection({
  education,
  documents,
  onSelectDocument
}: EducationDocumentsSectionProps) {
  const [docFilter, setDocFilter] = useState<DocFilter>('all');

  const docById = useMemo(() => {
    const map = new Map<string, DocumentItem>();
    for (const item of documents.items) {
      map.set(item.id, item);
    }
    return map;
  }, [documents.items]);

  const availableFilters = useMemo(() => {
    const categories = new Set(documents.items.map((doc) => doc.category));
    return ALL_DOC_FILTERS.filter((f) => f.id === 'all' || categories.has(f.id));
  }, [documents.items]);

  const filteredDocuments = useMemo(() => {
    if (docFilter === 'all') {
      return documents.items;
    }
    return documents.items.filter((doc) => doc.category === docFilter);
  }, [docFilter, documents.items]);

  return (
    <section id="formacion" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeader
        number={education.sectionNumber}
        title={education.sectionTitle}
        subtitle={education.sectionSubtitle}
      />

      <StaggerContainer
        className={`grid gap-5 ${education.items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}
      >
        {education.items.map((edu) => {
          const linkedDoc = edu.documentId ? docById.get(edu.documentId) : undefined;
          return (
            <StaggerItem
              key={edu.id}
              className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] p-6 transition-colors hover:border-[#0A0A0A]/40 dark:border-[#27272A] dark:bg-[#141414] dark:hover:border-[#FAFAFA]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E4E7] bg-[#FFFFFF] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#27272A] dark:text-[#D4D4D8]">
                  {edu.institution}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#52525B] uppercase dark:text-[#A1A1AA]">
                  {edu.status}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {edu.description}
                </p>

                {edu.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5 border-t border-[#E4E4E7] pt-3 dark:border-[#27272A]">
                    {edu.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {linkedDoc && (
                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectDocument(linkedDoc)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#0A0A0A] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white dark:border-[#FAFAFA] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Ver documento</span>
                  </button>
                </div>
              )}
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <Reveal className="mt-16">
        <div className="flex flex-col gap-4 border-b border-[#E4E4E7] pb-5 dark:border-[#27272A] sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
              {documents.sectionTitle}
            </h3>
            <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              {documents.sectionSubtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar documentos y certificados"
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] p-1 dark:border-[#27272A] dark:bg-[#141414]"
          >
            {availableFilters.map((filter) => {
              const active = docFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDocFilter(filter.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#0A0A0A] text-white dark:bg-[#FAFAFA] dark:text-[#0A0A0A]'
                      : 'text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredDocuments.map((doc) => {
              const assetUrl = getPublicAssetUrl(doc.filePath);
              const isImage = isImagePath(doc.filePath);
              return (
                <motion.article
                  key={doc.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] p-5 transition-colors hover:border-[#0A0A0A]/40 dark:border-[#27272A] dark:bg-[#141414] dark:hover:border-[#FAFAFA]/40"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded border border-[#E4E4E7] bg-[#F4F4F5] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0A0A0A] uppercase dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
                        {isImage ? (
                          <ImageIcon className="h-3 w-3" />
                        ) : (
                          <FileText className="h-3 w-3" />
                        )}
                        {doc.categoryLabel}
                      </span>
                      <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        {doc.date}
                      </span>
                    </div>

                    <h4 className="mt-3 text-base font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
                      {doc.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                      {doc.issuer} ·{' '}
                      <span className="font-mono text-[#0A0A0A] dark:text-[#FAFAFA]">
                        {doc.credentialId}
                      </span>
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {doc.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#E4E4E7] pt-4 dark:border-[#27272A]">
                    <button
                      type="button"
                      onClick={() => onSelectDocument(doc)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#0A0A0A] px-3.5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{isImage ? 'Ver imagen' : 'Ver PDF'}</span>
                    </button>

                    {doc.verifyUrl && (
                      <a
                        href={doc.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5] dark:border-[#27272A] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:bg-[#27272A]"
                      >
                        <BadgeCheck className="h-3.5 w-3.5" />
                        <span>Verificar</span>
                      </a>
                    )}

                    <a
                      href={assetUrl}
                      download={doc.fileName}
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-[#E4E4E7] bg-[#F4F4F5] px-3.5 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#E4E4E7] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:bg-[#27272A]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Descargar</span>
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
