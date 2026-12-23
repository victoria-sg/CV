import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationDocumentsSection } from './components/EducationDocumentsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PdfViewerModal } from './components/PdfViewerModal';
import { SkillsSection } from './components/SkillsSection';
import { getCvData, resolveProfileKeyFromSearch } from './data';
import { useTheme } from './hooks/useTheme';
import type { DocumentItem } from './types/cv';

export function App() {
  const { isDark, toggleTheme } = useTheme();
  const [selectedDocument, setSelectedDocument] = useState<DocumentItem | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const profileKey = useMemo(
    () => (typeof window !== 'undefined' ? resolveProfileKeyFromSearch(window.location.search) : 'default'),
    []
  );
  const activeCvData = useMemo(() => getCvData(profileKey), [profileKey]);

  useEffect(() => {
    document.title = `${activeCvData.profile.fullName} — ${activeCvData.profile.headline}`;
  }, [activeCvData.profile.fullName, activeCvData.profile.headline]);

  const handleDownloadCv = useCallback(async () => {
    if (isGeneratingPdf) {
      return;
    }

    setIsGeneratingPdf(true);
    setPdfError(null);

    try {
      const { downloadCvPdf } = await import('./lib/generateCvPdf');
      await downloadCvPdf(activeCvData);
    } catch (error) {
      console.error('Error al generar el CV en PDF:', error);
      setPdfError(
        'No se pudo generar el PDF en este momento. Intenta recargar la página y volver a intentarlo.'
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  }, [activeCvData, isGeneratingPdf]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
        <Navbar
          shortName={activeCvData.profile.shortName}
          initials={activeCvData.profile.initials}
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onDownloadCv={handleDownloadCv}
          isGeneratingPdf={isGeneratingPdf}
        />

        {pdfError && (
          <div
            role="alert"
            className="border-b border-[#0A0A0A] bg-[#0A0A0A] px-4 py-2.5 text-center text-xs text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
          >
            {pdfError}
          </div>
        )}

        <main>
          <Hero
            profile={activeCvData.profile}
            socialLinks={activeCvData.contact.socialLinks}
            onDownloadCv={handleDownloadCv}
            isGeneratingPdf={isGeneratingPdf}
          />
          <AboutSection profile={activeCvData.profile} />
          <ExperienceSection data={activeCvData.experience} />
          <EducationDocumentsSection
            education={activeCvData.education}
            documents={activeCvData.documents}
            onSelectDocument={setSelectedDocument}
          />
          <SkillsSection data={activeCvData.skills} profileKey={profileKey} />
          <ContactSection
            data={activeCvData.contact}
            onDownloadCv={handleDownloadCv}
            isGeneratingPdf={isGeneratingPdf}
          />
        </main>

        <Footer fullName={activeCvData.profile.fullName} />

        <PdfViewerModal
          documentItem={selectedDocument}
          onClose={() => setSelectedDocument(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
