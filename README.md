# Currículum Vitae Web — Perfil Híbrido (Ingeniería de Software & Docencia)

Aplicación web de currículum vitae interactivo con estética minimalista editorial en blanco y negro, soporte para modo claro/oscuro, arquitectura de contenido 100% desacoplada en archivos JSON, visor modal de documentos PDF adjuntos y generación directa en el navegador de un CV en formato **A4 real** sin utilizar `window.print()`.

---

## 1. Stack tecnológico y librerías

| Capa | Tecnología / Librería | Uso |
| :--- | :--- | :--- |
| Core | `react` + `react-dom` + `typescript` + `vite` | Aplicación SPA moderna y tipado estricto |
| Estilos | `tailwindcss` + `@tailwindcss/vite` | Diseño Mobile First monocromático con soporte claro/oscuro |
| Animaciones | `framer-motion` | Transiciones suaves, filtros animados y soporte `prefers-reduced-motion` |
| Iconografía | `lucide-react` | Iconos vectoriales limpios |
| PDF en cliente | `pdfmake` | Generación directa de CV en tamaño **A4** monocromático |
| Gestor de paquetes | `pnpm` | Instalación rápida y determinista (`pnpm-lock.yaml`) |
| Despliegue | GitHub Actions + GitHub Pages | Publicación automática al hacer `push` a `main` |

---

## 2. Estructura de carpetas

```text
.
├── .github/workflows/deploy.yml   # Workflow de despliegue automático en GitHub Pages
├── public/
│   ├── documents/                 # Coloca aquí tus PDFs reales (títulos, certificados)
│   ├── images/                    # Foto o retrato de perfil (ej. avatar.svg / foto.jpg)
│   └── favicon.svg                # Icono de la pestaña del navegador
├── src/
│   ├── components/                # Componentes de interfaz (Hero, Experiencia, Visor PDF, etc.)
│   ├── data/                      # TODO el contenido editable del CV en JSON
│   │   ├── profile.json           # Datos personales, resumen profesional y métricas
│   │   ├── experience.json        # Experiencia en ingeniería de software y docencia
│   │   ├── education.json         # Formación académica formal
│   │   ├── documents.json         # Catálogo de PDFs verificables
│   │   ├── skills.json            # Habilidades técnicas, pedagógicas e idiomas
│   │   ├── contact.json           # Correo, teléfono, ubicación y redes
│   │   └── index.ts               # Exportador tipado de los JSON
│   ├── hooks/
│   │   └── useTheme.ts            # Gestión del modo claro/oscuro
│   ├── lib/
│   │   ├── assets.ts              # Resolución de rutas relativas compatible con GitHub Pages
│   │   └── generateCvPdf.ts       # Constructor del PDF A4 monocromático con pdfmake
│   ├── types/
│   │   └── cv.ts                  # Interfaces TypeScript de cada sección
│   ├── App.tsx                    # Composición principal y lazy-loading del generador PDF
│   ├── index.css                  # Configuración Tailwind CSS v4 y tokens de tema
│   └── main.tsx                   # Punto de entrada React
├── index.html                     # Documento HTML base e inicialización segura del tema
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── vite.config.ts                 # Configuración de Vite y base path para GitHub Pages
```

---

## 3. Ejecución local con `pnpm`

```bash
# 1. Instalar dependencias
pnpm install

# 2. Iniciar servidor de desarrollo
pnpm run dev

# 3. Verificar tipos de TypeScript
pnpm run typecheck

# 4. Compilar para producción (carpeta dist/)
pnpm run build

# 5. Previsualizar la compilación localmente
pnpm run preview
```

---

## 4. Cómo personalizar el contenido (archivos JSON en `src/data/`)

No necesitas modificar ningún componente React para actualizar tu información. Solo edita los archivos dentro de `src/data/`:

### `src/data/profile.json`
Controla el encabezado, resumen profesional, pilares y métricas:
- `fullName`, `shortName`, `initials`: Tu nombre completo y monograma.
- `headline`, `subheadline`, `location`, `availability`: Título profesional híbrido y estado.
- `photo`: Ruta relativa dentro de `public/` (por ejemplo `"images/avatar.jpg"`).
- `pdfFileName`: Nombre del archivo que se descargará al pulsar **Descargar CV en PDF (A4)** (ej. `"CV-Victoria-Morales.pdf"`).
- `heroIntro` y `summaryParagraphs`: Descripción introductoria y párrafos del resumen.
- `pillars`: Dos tarjetas destacadas (ej. Ingeniería y Docencia).
- `metrics`: Cuatro cifras clave debajo del Hero.

### `src/data/experience.json`
Lista tus cargos en `items`. Cada entrada usa:
- `category`: `"engineering"` (Ingeniería de Software) o `"teaching"` (Docencia). Este campo alimenta automáticamente los filtros de la web **y separa ambas trayectorias dentro del PDF A4**.
- `categoryLabel`: Texto de la etiqueta visible (`"Ingeniería de Software"`, `"Docencia"`, etc.).
- `role`, `organization`, `location`, `period`, `current`: Cargo, institución, periodo y si es actual.
- `summary`, `achievements` (lista de viñetas) y `tags`.

### `src/data/education.json`
Lista tus estudios en `items`.
- Si deseas enlazar un diploma PDF directamente desde la tarjeta académica, asigna `documentId` con el mismo `id` de un elemento en `src/data/documents.json`.

### `src/data/documents.json`
Define los PDFs mostrados en la sección de documentos verificables:
- `category`: `"degree"` (Título), `"teaching"` (Docencia) o `"certification"` (Certificación).
- `fileName`: Nombre sugerido para la descarga (ej. `"titulo-ingenieria-software.pdf"`).
- `filePath`: Ruta relativa dentro de `public/` **sin barra inicial** (ej. `"documents/titulo-ingenieria-software.pdf"`).

### `src/data/skills.json`
- `technical`: Grupos de habilidades técnicas (`group` + `items`).
- `pedagogical`: Grupos de habilidades docentes y metodológicas.
- `languages`: Lista de idiomas con `name`, `proficiency` y `level` (`0` a `100`).

### `src/data/contact.json`
- `email`, `phone`, `location`, `availabilityNote`, `ctaTitle`, `ctaDescription` y `socialLinks`.

### Perfil alternativo para Atención al Cliente (`src/data/profiles/atencion.json`)
Para postular a puestos de atención al cliente o farmacia sin afectar el CV principal de ingeniería y docencia, el proyecto incluye una variante accesible por parámetro URL:
- **Perfil principal (Ingeniería & Docencia):** `https://victoria-sg.github.io/CV/`
- **Perfil Atención al Cliente / Farmacia:** `https://victoria-sg.github.io/CV/?perfil=atencion` (también acepta `?perfil=farmacia` o `?perfil=atencion-cliente`)

Esta variante edita su propio titular, experiencia (priorizando `Gestor de Ventas — Minimarket Vega`), habilidades, nombre de archivo (`CV-Victoria-Sagnay-Atencion.pdf`) y código QR del PDF A4 desde [atencion.json](src/data/profiles/atencion.json), reutilizando automáticamente el correo y teléfono de `src/data/contact.json`.

---

## 5. Cómo agregar tus PDFs reales y foto de perfil

1. Copia tus archivos PDF reales dentro de **`public/documents/`** (por ejemplo `public/documents/mi-titulo.pdf`).
2. Abre **`src/data/documents.json`** y registra o actualiza el objeto correspondiente con `"filePath": "documents/mi-titulo.pdf"`.
   > Importante: Mantén las rutas **sin `/` al inicio** (`documents/archivo.pdf`, no `/documents/archivo.pdf`) para que funcionen tanto en localhost como en subdirectorios de GitHub Pages.
3. Para cambiar tu foto, coloca la imagen en **`public/images/`** (ej. `public/images/foto.jpg`) y actualiza `"photo": "images/foto.jpg"` en `src/data/profile.json`.

---

## 6. Generación del CV en A4 monocromático

- El archivo `src/lib/generateCvPdf.ts` construye el documento directamente en el navegador mediante `pdfmake` (`pageSize: 'A4'`, orientación vertical, márgenes equilibrados y texto vectorial seleccionable).
- Se carga de forma diferida (`import('./lib/generateCvPdf')`) únicamente cuando el usuario hace clic en **Descargar CV**, manteniendo ligera la carga inicial de la página.
- Respeta la identidad blanco y negro editorial sobre fondo blanco puro (`#FFFFFF`), ideal para lectura digital e impresión económica en papel.

---

## 7. Publicar en GitHub Pages

El proyecto incluye el flujo `.github/workflows/deploy.yml` listo para ejecutarse automáticamente en cada `push` a `main`:

1. Sube este repositorio a GitHub en la rama `main`.
2. En GitHub, ve a **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Haz un `push` a `main` (o ejecuta manualmente el workflow desde la pestaña **Actions**).
5. El workflow detecta automáticamente si tu repositorio es de tipo usuario (`usuario.github.io`, `base=/`) o de proyecto (`usuario.github.io/nombre-repo/`, `base=/nombre-repo/`), compila con `pnpm run build` y publica la carpeta `dist/`.
