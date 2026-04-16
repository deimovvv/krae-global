# KRAE — System Architecture

**A Living Artistic System**
Arquitectura técnica y conceptual del ecosistema web.

---

# 1. Visión General

KRAE no es una web tradicional.
Es un sistema interdependiente donde:

* Records
* Experiences
* Archive
* Lab
* Community

funcionan como órganos de un mismo organismo.

El sistema se compone de tres grandes capas:

```
[ Public Website ]
        ↓
[ Application Layer (Next.js) ]
        ↓
[ Database + Storage ]
        ↑
[ Dashboard (Sistema Nervioso) ]
```

---

# 2. Stack Tecnológico

## Frontend

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* shadcn/ui (Radix UI)

## Backend

* Next.js Route Handlers + Server Actions
* Prisma ORM
* PostgreSQL (Supabase / Neon)

## Autenticación

* NextAuth o Clerk

## Storage

* Cloudflare R2 (S3 compatible)

## Deploy

* Vercel (Frontend)
* Supabase/Neon (DB)
* R2 (Media)

---

# 3. Estructura del Proyecto (App Router)

```
app/
  (public)/
    page.tsx
    about/page.tsx
    records/page.tsx
    experiences/page.tsx
    archive/page.tsx
    archive/[slug]/page.tsx
    lab/page.tsx
    community/page.tsx
    contact/page.tsx

  (dashboard)/
    dashboard/layout.tsx
    dashboard/page.tsx
    dashboard/content/page.tsx
    dashboard/content/new/page.tsx
    dashboard/content/[id]/page.tsx
    dashboard/media/page.tsx
    dashboard/settings/page.tsx

  api/
    revalidate/route.ts
```

---

# 4. Arquitectura Conceptual

## Public Website

Funciona como:

* Mapa del ecosistema
* Archivo navegable
* Portal editorial

Características:

* SSG / ISR
* SEO optimizado
* URLs limpias
* Interconexión entre piezas

---

## Dashboard (Sistema Nervioso)

No es solo un CMS.
Es el centro de regulación del organismo.

Permite:

* Crear contenido
* Editar contenido
* Relacionar piezas
* Publicar / despublicar
* Subir media
* Gestionar usuarios

Flujo:

```
Crear → Draft → Review → Publish → Archive
```

---

# 5. Modelo de Datos

## ContentItem (Entidad Universal)

Representa cualquier pieza del ecosistema.

Campos:

* id
* title
* slug (único)
* type (record | experience | archive | lab | community)
* status (draft | review | published | archived)
* excerpt
* content (MDX o rich text JSON)
* coverImage
* gallery[]
* audioUrls[]
* videoUrls[]
* tags[]
* relations[]
* publishDate
* createdAt
* updatedAt

---

## Tag

* id
* name
* slug

---

## Relation

* id
* fromContentId
* toContentId
* relationType

Permite interdependencia real.

---

## User

* id
* name
* email
* role (admin | editor | viewer)

---

## Asset

* id
* url
* type (image | audio | video | pdf)
* relatedContentId

---

# 6. Flujo de Publicación

```
Dashboard → Server Action → Prisma → DB
                          ↓
                    Revalidate Path
                          ↓
                   Public Website
```

El sitio público nunca escribe datos.
Solo consume.

---

# 7. Dashboard Interno

## layout.tsx

* Sidebar con órganos
* Topbar con usuario y estado

## dashboard/page.tsx

* Vista general del sistema
* Drafts pendientes
* Últimos publicados
* Salud del ecosistema

## content/

* Tabla filtrable
* Crear nueva pieza
* Editor
* Relaciones cruzadas

## media/

* Biblioteca centralizada
* Gestión de assets

## settings/

* SEO global
* Usuarios
* Configuración general

---

# 8. Performance

* Website: SSG + ISR
* Dashboard: Server Components por defecto
* Client Components solo cuando sea necesario
* Lazy loading de media pesada

---

# 9. Escalabilidad Futura

Posibilidades:

* Graph View del ecosistema
* Timeline histórico
* Sistema de versionado
* Contribuciones públicas moderadas
* DAO cultural híbrida
* API pública para terceros
* Visualización relacional tipo constelación

---

# 10. Filosofía Técnica

* Nada aislado
* Todo conectado
* Archivo como centro
* Largo plazo sobre velocidad
* Arquitectura modular

El sistema no es un sitio.
Es un organismo digital.

---

# 11. Resumen

Website = Mapa visible
Dashboard = Sistema nervioso
Database = Memoria
Relaciones = Interdependencia

KRAE no publica contenido.
KRAE construye archivo vivo.

---

END OF DOCUMENT
