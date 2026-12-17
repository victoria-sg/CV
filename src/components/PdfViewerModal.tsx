import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BadgeCheck, Download, ExternalLink, FileText, Image as ImageIcon, X } from 'lucide-react';
import { getPublicAssetUrl } from '../lib/assets';
import type { DocumentItem } from '../types/cv';

interface PdfViewerModalProps {
  documentItem: DocumentItem | null;
  onClose: () => void;
}

function isImageFile(filePath: string): boolean {
  return /\.(jpe?g|png|webp|gif)$/i.test(filePath);
}

export function PdfViewerModal({ documentItem, onClose }: PdfViewerModalProps) {
  const [assetLoaded, setAssetLoaded] = useState(false);

  useEffect(() => {
    setAssetLoaded(false);
  }, [documentItem?.id]);

  useEffect(() => {
    if (!documentItem) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [documentItem, onClose]);

  const assetUrl = documentItem ? getPublicAssetUrl(documentItem.filePath) : '';
  const isImage = documentItem ? isImageFile(documentItem.filePath) : false;

  return (
    <AnimatePresence>
      {documentItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] shadow-2xl dark:border-[#27272A] dark:bg-[#141414]"
          >
            <div className="flex flex-col gap-3 border-b border-[#E4E4E7] bg-[#FAFAFA] px-4 py-3.5 dark:border-[#27272A] dark:bg-[#0A0A0A] sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#52525B] uppercase dark:text-[#A1A1AA]">
                  {isImage ? (
                    <ImageIcon className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <FileText className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{documentItem.categoryLabel}</span>
                  <span>·</span>
                  <span>{documentItem.credentialId}</span>
                </div>
                <h3
                  id="pdf-modal-title"
                  className="mt-1 truncate text-base font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]"
                >
                  {documentItem.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {documentItem.verifyUrl && (
                  <a
                    href={documentItem.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5] dark:border-[#27272A] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:bg-[#27272A]"
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    <span>Insignia Credly</span>
                  </a>
                )}

                <a
                  href={assetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5] dark:border-[#27272A] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:bg-[#27272A]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Abrir pestaña</span>
                </a>

                <a
                  href={assetUrl}
                  download={documentItem.fileName}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0A0A0A] px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Descargar</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar visor de documento"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E4E7] bg-[#FFFFFF] text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5] dark:border-[#27272A] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:bg-[#27272A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#F4F4F5] dark:bg-[#0A0A0A]">
              {!assetLoaded && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  Cargando documento...
                </div>
              )}

              {isImage ? (
                <div className="flex h-full w-full items-center justify-center p-4 sm:p-8">
                  <img
                    src={assetUrl}
                    alt={documentItem.title}
                    onLoad={() => setAssetLoaded(true)}
                    className="max-h-full max-w-full rounded-md border border-[#E4E4E7] object-contain shadow-sm dark:border-[#27272A]"
                  />
                </div>
              ) : (
                <iframe
                  src={`${assetUrl}#view=FitH`}
                  title={documentItem.title}
                  onLoad={() => setAssetLoaded(true)}
                  className="h-full w-full border-0"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E4E7] bg-[#FAFAFA] px-4 py-2.5 text-xs text-[#52525B] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#A1A1AA] sm:px-6">
              <span>
                {documentItem.issuer} · {documentItem.date}
              </span>
              {!isImage && (
                <span>
                  Si tu navegador móvil no renderiza el PDF embebido, usa «Abrir pestaña» o «Descargar».
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
