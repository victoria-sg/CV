import type { Column, Content, TDocumentDefinitions } from 'pdfmake/interfaces';
import type { ExperienceItem, FullCvData, SkillGroup } from '../types/cv';
import { getPublicAssetUrl } from './assets';

const COLOR_BLACK = '#0A0A0A';
const COLOR_BODY = '#27272A';
const COLOR_MUTED = '#52525B';
const COLOR_RULE = '#D4D4D8';
const PAGE_WIDTH_CONTENT = 507; // A4 (595.28pt) - horizontal margins (44 * 2)

function sectionHeading(title: string): Content {
  return {
    stack: [
      {
        text: title.toUpperCase(),
        style: 'sectionTitle',
        margin: [0, 14, 0, 4]
      },
      {
        canvas: [
          {
            type: 'line',
            x1: 0,
            y1: 0,
            x2: PAGE_WIDTH_CONTENT,
            y2: 0,
            lineWidth: 0.6,
            lineColor: COLOR_RULE
          }
        ],
        margin: [0, 0, 0, 8]
      }
    ],
    unbreakable: true
  };
}

function buildExperienceBlock(item: ExperienceItem): Content {
  const blockStack: Content[] = [
    {
      columns: [
        {
          width: '*',
          text: item.role,
          style: 'itemTitle'
        },
        {
          width: 'auto',
          text: item.period,
          style: 'itemMetaRight'
        }
      ],
      margin: [0, 0, 0, 2]
    },
    {
      text: `${item.organization}  ·  ${item.location}`,
      style: 'itemSubtitle',
      margin: [0, 0, 0, 4]
    },
    {
      text: item.summary,
      style: 'bodyText',
      margin: [0, 0, 0, 4]
    }
  ];

  if (item.achievements.length > 0) {
    blockStack.push({
      ul: item.achievements.map((achievement) => ({
        text: achievement,
        style: 'bulletText',
        margin: [0, 0, 0, 2]
      })),
      margin: [4, 0, 0, 4]
    });
  }

  if (item.tags.length > 0) {
    blockStack.push({
      text: `Enfoque: ${item.tags.join(' · ')}`,
      style: 'tagsLine',
      margin: [0, 1, 0, 0]
    });
  }

  if (item.link) {
    blockStack.push({
      text: [
        { text: 'Repositorio: ', color: COLOR_MUTED },
        { text: item.link.url, link: item.link.url, decoration: 'underline', color: COLOR_BLACK }
      ],
      fontSize: 8,
      margin: [0, 2, 0, 0]
    });
  }

  return {
    stack: blockStack,
    unbreakable: true,
    margin: [0, 0, 0, 10]
  };
}

function buildSkillColumn(title: string, groups: SkillGroup[]): Column {
  return {
    width: '*',
    stack: [
      {
        text: title,
        style: 'columnHeading',
        margin: [0, 0, 0, 6]
      },
      ...groups.map<Content>((group) => ({
        text: [
          { text: `${group.group}: `, bold: true, color: COLOR_BLACK },
          { text: group.items.join(', '), color: COLOR_BODY }
        ],
        fontSize: 8.75,
        lineHeight: 1.35,
        margin: [0, 0, 0, 4]
      }))
    ]
  };
}

async function loadMonochromePhotoDataUrl(photoPath?: string): Promise<string | undefined> {
  if (!photoPath || typeof window === 'undefined' || typeof document === 'undefined') {
    return undefined;
  }

  let objectUrl: string | undefined;
  try {
    const response = await fetch(getPublicAssetUrl(photoPath));
    if (!response.ok) {
      return undefined;
    }

    const blob = await response.blob();
    objectUrl = URL.createObjectURL(blob);

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error('Image load failed'));
      element.src = objectUrl!;
    });

    const naturalWidth = img.naturalWidth || 256;
    const naturalHeight = img.naturalHeight || 256;
    const targetLongSide = Math.min(480, Math.max(372, Math.max(naturalWidth, naturalHeight)));
    const scale = targetLongSide / Math.max(naturalWidth, naturalHeight);
    const innerW = Math.max(1, Math.round(naturalWidth * scale));
    const innerH = Math.max(1, Math.round(naturalHeight * scale));
    const pad = 14;

    const canvas = document.createElement('canvas');
    canvas.width = innerW + pad * 2;
    canvas.height = innerH + pad * 2;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return undefined;
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, pad, pad, innerW, innerH);

    const imageData = ctx.getImageData(pad, pad, innerW, innerH);
    const pixels = imageData.data;
    const contrast = 1.05;
    for (let i = 0; i < pixels.length; i += 4) {
      const lum = 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
      const adjusted = Math.min(255, Math.max(0, Math.round((lum - 128) * contrast + 128)));
      pixels[i] = adjusted;
      pixels[i + 1] = adjusted;
      pixels[i + 2] = adjusted;
    }
    ctx.putImageData(imageData, pad, pad);

    ctx.strokeStyle = COLOR_RULE;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

    return canvas.toDataURL('image/jpeg', 0.94);
  } catch {
    return undefined;
  } finally {
    if (objectUrl) {
      URL.revokeObjectURL(objectUrl);
    }
  }
}

export function buildCvDocDefinition(
  data: FullCvData,
  photoDataUrl?: string
): TDocumentDefinitions {
  const { profile, experience, education, documents, skills, contact } = data;

  const serviceItems = experience.items.filter((item) => item.category === 'service');
  const engineeringItems = experience.items.filter((item) => item.category === 'engineering');
  const teachingItems = experience.items.filter((item) => item.category === 'teaching');
  const hasServiceTrack = serviceItems.length > 0;

  const contactParts = [
    contact.location,
    contact.email,
    contact.phone,
    ...contact.socialLinks.slice(0, 2).map((link) => link.handle)
  ].filter(Boolean);

  const headerTextStack: Content[] = [
    {
      text: profile.fullName,
      style: 'nameTitle',
      margin: [0, 0, 0, 3]
    },
    {
      text: profile.headline,
      style: 'headlineTitle',
      margin: [0, 0, 0, 6]
    },
    {
      text: contactParts.join('  ·  '),
      style: 'contactLine'
    }
  ];

  const headerBlock: Content = photoDataUrl
    ? {
        columns: [
          {
            width: '*',
            stack: headerTextStack
          },
          {
            width: 68,
            image: photoDataUrl,
            fit: [68, 78],
            alignment: 'right'
          }
        ],
        columnGap: 16,
        margin: [0, 0, 0, 10]
      }
    : {
        stack: headerTextStack,
        margin: [0, 0, 0, 10]
      };

  const content: Content[] = [
    headerBlock,
    {
      canvas: [
        {
          type: 'line',
          x1: 0,
          y1: 0,
          x2: PAGE_WIDTH_CONTENT,
          y2: 0,
          lineWidth: 1.2,
          lineColor: COLOR_BLACK
        }
      ],
      margin: [0, 0, 0, 4]
    },
    sectionHeading('Perfil Profesional'),
    ...profile.summaryParagraphs.map<Content>((paragraph, index) => ({
      text: paragraph,
      style: 'bodyText',
      margin: [0, 0, 0, index === profile.summaryParagraphs.length - 1 ? 2 : 5]
    }))
  ];

  if (serviceItems.length > 0) {
    content.push(
      sectionHeading('Experiencia en Atención al Cliente y Gestión Comercial'),
      ...serviceItems.map(buildExperienceBlock)
    );
  }

  if (engineeringItems.length > 0) {
    content.push(
      sectionHeading(
        hasServiceTrack
          ? 'Experiencia Complementaria en Soporte TI y Sistemas'
          : 'Experiencia en Ingeniería de Software'
      ),
      ...engineeringItems.map(buildExperienceBlock)
    );
  }

  if (teachingItems.length > 0) {
    content.push(
      sectionHeading(hasServiceTrack ? 'Experiencia Docente' : 'Experiencia Docente y Mentoría'),
      ...teachingItems.map(buildExperienceBlock)
    );
  }

  if (education.items.length > 0) {
    content.push(
      sectionHeading('Formación Académica'),
      ...education.items.map<Content>((edu) => ({
        stack: [
          {
            columns: [
              { width: '*', text: edu.degree, style: 'itemTitle' },
              { width: 'auto', text: edu.period, style: 'itemMetaRight' }
            ],
            margin: [0, 0, 0, 2]
          },
          {
            text: `${edu.institution}  ·  ${edu.location}  ·  ${edu.status}`,
            style: 'itemSubtitle',
            margin: [0, 0, 0, 3]
          },
          {
            text: edu.description,
            style: 'bodyText'
          }
        ],
        unbreakable: true,
        margin: [0, 0, 0, 8]
      }))
    );
  }

  if (documents.items.length > 0) {
    content.push(
      sectionHeading('Certificaciones y Credenciales Verificables'),
      ...documents.items.map<Content>((doc) => ({
        columns: [
          {
            width: '*',
            text: [
              { text: doc.title, bold: true, color: COLOR_BLACK },
              { text: ` — ${doc.issuer} (${doc.credentialId})`, color: COLOR_MUTED }
            ],
            fontSize: 8.75,
            lineHeight: 1.35
          },
          {
            width: 'auto',
            text: doc.date,
            style: 'itemMetaRight'
          }
        ],
        margin: [0, 0, 0, 4]
      }))
    );
  }

  content.push(
    sectionHeading('Habilidades e Idiomas'),
    {
      columns: [
        buildSkillColumn(skills.technicalTitle, skills.technical),
        buildSkillColumn(skills.pedagogicalTitle, skills.pedagogical)
      ],
      columnGap: 20,
      margin: [0, 0, 0, 8]
    },
    {
      text: [
        { text: `${skills.languagesTitle}: `, bold: true, color: COLOR_BLACK },
        {
          text: skills.languages
            .map((lang) => `${lang.name} (${lang.proficiency})`)
            .join('  ·  '),
          color: COLOR_BODY
        }
      ],
      fontSize: 8.75,
      lineHeight: 1.35
    }
  );

  if (profile.onlineCvUrl) {
    content.push({
      table: {
        widths: ['*'],
        body: [
          [
            {
              columns: [
                {
                  width: 62,
                  qr: profile.onlineCvUrl,
                  fit: 58,
                  foreground: COLOR_BLACK,
                  background: '#FFFFFF',
                  eccLevel: 'M'
                },
                {
                  width: '*',
                  stack: [
                    {
                      text: 'CURRÍCULUM VIRTUAL Y CREDENCIALES',
                      fontSize: 8.5,
                      bold: true,
                      color: COLOR_BLACK,
                      characterSpacing: 0.9,
                      margin: [0, 2, 0, 3]
                    },
                    {
                      text:
                        profile.pdfQrDescription ??
                        'Escanea el código QR o abre el enlace para ver la versión interactiva, el proyecto EPP Monitor y los documentos verificables:',
                      fontSize: 8.25,
                      color: COLOR_MUTED,
                      margin: [0, 0, 0, 4]
                    },
                    {
                      text: profile.onlineCvUrl,
                      link: profile.onlineCvUrl,
                      decoration: 'underline',
                      bold: true,
                      fontSize: 8.5,
                      color: COLOR_BLACK
                    }
                  ]
                }
              ],
              columnGap: 14,
              margin: [10, 8, 10, 8]
            }
          ]
        ]
      },
      layout: {
        hLineWidth: () => 0.6,
        vLineWidth: () => 0.6,
        hLineColor: () => COLOR_RULE,
        vLineColor: () => COLOR_RULE,
        paddingLeft: () => 0,
        paddingRight: () => 0,
        paddingTop: () => 0,
        paddingBottom: () => 0
      },
      unbreakable: true,
      margin: [0, 14, 0, 0]
    });
  }

  return {
    pageSize: 'A4',
    pageOrientation: 'portrait',
    pageMargins: [44, 42, 44, 46],
    info: {
      title: `CV - ${profile.fullName}`,
      author: profile.fullName,
      subject: profile.headline,
      keywords: 'CV, Ingeniería de Software, Docencia, Currículum Vitae'
    },
    defaultStyle: {
      font: 'Roboto',
      fontSize: 9.25,
      color: COLOR_BODY,
      lineHeight: 1.38
    },
    styles: {
      nameTitle: {
        fontSize: 20,
        bold: true,
        color: COLOR_BLACK
      },
      headlineTitle: {
        fontSize: 11,
        bold: true,
        color: COLOR_MUTED
      },
      contactLine: {
        fontSize: 8.5,
        color: COLOR_MUTED
      },
      sectionTitle: {
        fontSize: 9.25,
        bold: true,
        color: COLOR_BLACK,
        characterSpacing: 1.1
      },
      itemTitle: {
        fontSize: 10,
        bold: true,
        color: COLOR_BLACK
      },
      itemSubtitle: {
        fontSize: 8.75,
        color: COLOR_MUTED
      },
      itemMetaRight: {
        fontSize: 8.5,
        color: COLOR_MUTED,
        alignment: 'right'
      },
      bodyText: {
        fontSize: 9,
        color: COLOR_BODY
      },
      bulletText: {
        fontSize: 8.75,
        color: COLOR_BODY
      },
      tagsLine: {
        fontSize: 8,
        color: COLOR_MUTED
      },
      columnHeading: {
        fontSize: 9,
        bold: true,
        color: COLOR_BLACK
      }
    },
    footer: (currentPage, pageCount) => ({
      columns: [
        {
          text: `${profile.fullName} · Currículum Vitae`,
          fontSize: 7.75,
          color: COLOR_MUTED,
          margin: [44, 10, 0, 0]
        },
        {
          text: `Página ${currentPage} de ${pageCount}`,
          fontSize: 7.75,
          color: COLOR_MUTED,
          alignment: 'right',
          margin: [0, 10, 44, 0]
        }
      ]
    }),
    content
  };
}

interface PdfMakeModuleShape {
  default?: PdfMakeModuleShape;
  addVirtualFileSystem?: (vfs: Record<string, string>) => void;
  vfs?: Record<string, string>;
  createPdf: (docDefinition: TDocumentDefinitions) => {
    download: (fileName: string, cb?: () => void) => void;
  };
}

function extractVfsMap(rawModule: unknown): Record<string, string> {
  if (!rawModule || typeof rawModule !== 'object') {
    return {};
  }
  const mod = rawModule as Record<string, unknown>;
  if (typeof mod['Roboto-Regular.ttf'] === 'string') {
    return mod as Record<string, string>;
  }
  if (mod.default && typeof mod.default === 'object') {
    return extractVfsMap(mod.default);
  }
  if (mod.vfs && typeof mod.vfs === 'object') {
    return extractVfsMap(mod.vfs);
  }
  if (
    mod.pdfMake &&
    typeof mod.pdfMake === 'object' &&
    'vfs' in (mod.pdfMake as Record<string, unknown>)
  ) {
    return extractVfsMap((mod.pdfMake as Record<string, unknown>).vfs);
  }
  return {};
}

export async function downloadCvPdf(data: FullCvData): Promise<void> {
  const [pdfMakeImport, vfsImport, photoDataUrl] = await Promise.all([
    import('pdfmake/build/pdfmake'),
    import('pdfmake/build/vfs_fonts'),
    loadMonochromePhotoDataUrl(data.profile.photo)
  ]);

  const rawPdfMake = pdfMakeImport as unknown as PdfMakeModuleShape;
  const pdfMake = rawPdfMake.default ?? rawPdfMake;
  const vfsMap = extractVfsMap(vfsImport);

  if (typeof pdfMake.addVirtualFileSystem === 'function') {
    pdfMake.addVirtualFileSystem(vfsMap);
  } else {
    pdfMake.vfs = vfsMap;
  }

  const docDefinition = buildCvDocDefinition(data, photoDataUrl);
  const fileName = data.profile.pdfFileName || 'CV.pdf';

  await new Promise<void>((resolve, reject) => {
    try {
      const pdfDoc = pdfMake.createPdf(docDefinition);
      pdfDoc.download(fileName, () => resolve());
    } catch (error) {
      reject(error);
    }
  });
}
