# KRAE — Guía de Media y Assets

Dónde se guarda cada tipo de contenido multimedia en el proyecto.

---

## Estructura de carpetas

```
public/
├── images/           ← Imágenes del sitio (fotos, covers, gallery)
│   ├── imagen.png
│   └── ref1.png
│
├── videos/           ← Videos del sitio (hero, backgrounds, piezas)
│   └── video.mp4
│
├── fonts/            ← Tipografías locales (NO subir a Git si son licenciadas)
│   ├── Morn-Regular.ttf
│   └── HelveticaNowDisplay-Regular.ttf
│
├── hero.png          ← Imagen hero (mover a /images/ eventualmente)
└── *.svg             ← Íconos y logos SVG

src/
├── fonts/            ← Fuentes usadas por Next.js (local font loading)
│   ├── Morn-ExtraLight.ttf
│   ├── Morn-Regular.ttf
│   ├── Morn-Medium.ttf
│   └── Morn-UltraBold.ttf
```

---

## 🖼️ Imágenes

**Ubicación:** `public/images/`

- Covers de records, experiences, archive, lab
- Fotos de galería
- Imágenes editoriales

**Cómo referenciar desde el código:**
```tsx
<img src="/images/mi-imagen.jpg" alt="Descripción" />
// o con Next.js Image:
import Image from "next/image";
<Image src="/images/mi-imagen.jpg" alt="Descripción" width={800} height={600} />
```

**Recomendaciones:**
- Formato: `.webp` o `.jpg` (comprimidas)
- Tamaño máximo: ~500KB por imagen
- Nombres en kebab-case: `uspallata-landscape-01.jpg`
- Para covers: 1200×800px o similar ratio 3:2

**Subcarpetas sugeridas a futuro:**
```
public/images/
├── records/          ← Covers y fotos de releases
├── experiences/      ← Fotos de eventos y experiencias
├── archive/          ← Piezas del archivo
├── lab/              ← Imágenes de laboratorio
└── general/          ← Fotos editoriales, hero, etc.
```

---

## 🎬 Videos

**Ubicación:** `public/videos/`

- Video del hero (home)
- Videos de piezas o backgrounds

**Cómo referenciar:**
```tsx
<video src="/videos/video.mp4" autoPlay muted loop playsInline />
```

**Recomendaciones:**
- Formato: `.mp4` (H.264)
- Máximo: ~5MB para hero/backgrounds (comprimidos)
- Para videos largos → usar YouTube/Vimeo embed en vez de hostear

**A futuro (producción):**
- Videos pesados → **Cloudflare R2** o **Cloudflare Stream**
- Solo videos livianos (hero, loops) locales en `public/videos/`

---

## 🎵 Audio / Music

**NO se hostean localmente.** Se embeben desde plataformas externas.

### SoundCloud (tracks y EPs)
```tsx
<iframe
  src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/TU_TRACK_ID&color=%230A0A0A&auto_play=false&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false"
  width="100%"
  height="166"
  frameBorder="no"
  allow="autoplay"
/>
```

### Bandcamp (releases específicos)
```tsx
<iframe
  src="https://bandcamp.com/EmbeddedPlayer/track=TU_TRACK_ID/size=large/bgcol=0A0A0A/linkcol=EDEDED/tracklist=false/artwork=none/transparent=true/"
  width="100%"
  height="120"
  frameBorder="0"
/>
```

**Resumen audio:**
| Plataforma | Uso | Embed |
|---|---|---|
| SoundCloud | Tracks individuales, EPs, playlists | `<iframe>` embed player |
| Bandcamp | Releases con venta/descarga | `<iframe>` embed player |
| YouTube | Video-música, clips | `<iframe>` embed |

---

## 🔤 Tipografías

**Ubicación:** `src/fonts/` (para Next.js local font loading)

| Archivo | Peso | Variable CSS |
|---|---|---|
| `Morn-ExtraLight.ttf` | 200 | `--font-grotesk` |
| `Morn-Regular.ttf` | 400 | `--font-grotesk` |
| `Morn-Medium.ttf` | 500 | `--font-grotesk` |
| `Morn-UltraBold.ttf` | 800 | `--font-grotesk` |

**Serif (Google Font):** Cormorant Garamond → `--font-serif`

---

## 📁 Producción / Futuro

Cuando se implemente el backend con Dashboard:

| Tipo | Storage | Detalle |
|---|---|---|
| Imágenes | **Cloudflare R2** | S3-compatible, CDN global |
| Videos pesados | **Cloudflare R2 / Stream** | Streaming optimizado |
| Audio | **SoundCloud / Bandcamp** | Embeds externos |
| PDFs / Docs | **Cloudflare R2** | Descargas directas |
| Fuentes | **Local** (`src/fonts/`) | Cargadas por Next.js |

**URL base en producción:**
```
https://media.krae.ar/images/...
https://media.krae.ar/videos/...
```

---

## Resumen rápido

| Tipo | Dónde va ahora | Dónde irá en producción |
|---|---|---|
| 🖼️ Imágenes | `public/images/` | Cloudflare R2 |
| 🎬 Videos (cortos) | `public/videos/` | Local o R2 |
| 🎬 Videos (largos) | YouTube/Vimeo embed | YouTube/Vimeo embed |
| 🎵 Audio | SoundCloud/Bandcamp embed | SoundCloud/Bandcamp embed |
| 🔤 Fuentes | `src/fonts/` | `src/fonts/` |
| 📄 PDFs | `public/docs/` (futuro) | Cloudflare R2 |

---

*KRAE no hostea audio. KRAE conecta nodos.*
