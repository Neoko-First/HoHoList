# HoHoList — Handoff Frontend, SEO & Internationalisation

> Stack : Next.js 15 (App Router) · TypeScript strict · shadcn/ui · Tailwind CSS v4 · next-intl

---

## 1. Structure de projet

```
app/
├── [locale]/                     # Segment dynamique de locale
│   ├── layout.tsx                # RootLayout — charge les messages i18n côté serveur
│   ├── page.tsx                  # Landing page (RSC)
│   ├── create/
│   │   └── page.tsx              # Création de groupe (RSC + Client form)
│   ├── draw/
│   │   └── [token]/
│   │       └── page.tsx          # Page tirage (RSC)
│   └── wishlist/
│       └── [token]/
│           └── page.tsx          # Wishlist (RSC)
├── layout.tsx                    # Layout racine minimal (pas de texte ici)
└── globals.css

i18n/
├── routing.ts                    # Config des locales + locale par défaut
├── navigation.ts                 # Link, useRouter, redirect typés par locale
└── request.ts                    # Résolution des messages par requête serveur

messages/
├── fr.json                       # Textes français
└── en.json                       # Textes anglais

middleware.ts                     # Détection + redirection automatique de locale
next.config.ts                    # Plugin next-intl
```

---

## 2. Configuration next-intl

### `i18n/routing.ts`

```ts
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
  // 'as-needed' = /fr disparaît de l'URL, /en reste préfixé
  localePrefix: 'as-needed'
});
```

### `i18n/navigation.ts`

```ts
// ⚠️ Toujours importer Link, redirect, useRouter depuis CE fichier
// et jamais depuis next/link ou next/navigation directement.
// Sans ça, la locale disparaît de l'URL lors des navigations.
import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const { Link, redirect, useRouter, usePathname, getPathname } =
  createNavigation(routing);
```

### `i18n/request.ts`

```ts
import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  // Fallback sur la locale par défaut si absente ou invalide
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    // Import dynamique — seul le fichier de la locale courante est chargé
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
```

### `middleware.ts` (racine du projet)

```ts
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  // Toutes les routes sauf _next, _vercel et les assets statiques
  matcher: ['/((?!_next|_vercel|.*\\..*).*)']
};
```

### `next.config.ts`

```ts
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

export default withNextIntl({
  // reste de la config Next.js
});
```

---

## 3. Layout racine `[locale]`

```tsx
// app/[locale]/layout.tsx
// Server Component — pas de 'use client'

import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Fredoka, DM_Sans, Space_Mono } from 'next/font/google';

// Chargement des fonts Google via next/font (optimisé, self-hosted automatiquement)
const fredoka = Fredoka({ subsets: ['latin'], variable: '--font-display' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' });
const spaceMono = Space_Mono({ weight: '400', subsets: ['latin'], variable: '--font-mono' });

interface Props {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    metadataBase: new URL('https://hoholist.com'),
    title: { default: t('title'), template: `%s · HoHoList` },
    description: t('description'),
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) notFound();

  // Tous les messages chargés une fois côté serveur.
  // next-intl les injecte ensuite dans les Client Components via le Provider.
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${fredoka.variable} ${dmSans.variable} ${spaceMono.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
```

---

## 4. Pattern de traduction — Server vs Client

**Règle d'or : tout texte visible est rendu côté serveur par défaut.**

```tsx
// ✅ Server Component (page.tsx, layout.tsx)
// getTranslations est async — zéro JS envoyé au client pour ce texte
import { getTranslations } from 'next-intl/server';

export default async function HomePage() {
  const t = await getTranslations('Home');
  return <h1>{t('hero.title')}</h1>;
}
```

```tsx
// ✅ Client Component (formulaires, interactions, états)
'use client';
import { useTranslations } from 'next-intl';

export function CreateGroupForm() {
  // Les messages sont déjà disponibles via NextIntlClientProvider
  const t = useTranslations('CreateGroup');
  return <input placeholder={t('fields.groupName')} />;
}
```

> **À ne jamais faire** : importer `useTranslations` dans un Server Component
> ou `getTranslations` dans un Client Component.

---

## 5. Structure des fichiers de messages

```json
// messages/fr.json
{
  "Metadata": {
    "title": "HoHoList — Organisez votre Secret Santa",
    "description": "Créez votre groupe Secret Santa en 2 minutes, tirez les noms au sort et partagez vos idées cadeaux."
  },
  "Home": {
    "hero": {
      "title": "Organisez votre Secret Santa en 2 minutes 🎅",
      "subtitle": "Invitez vos proches, tirez les noms, partagez vos wishlists.",
      "cta": "Créer un groupe"
    },
    "howItWorks": {
      "title": "Comment ça marche ?",
      "steps": {
        "create": { "title": "Créez votre groupe", "desc": "Donnez un nom, un budget et ajoutez vos participants." },
        "draw": { "title": "Tirez les noms", "desc": "L'algorithme fait le tirage, chacun reçoit un lien secret." },
        "gift": { "title": "Offrez avec joie", "desc": "Consultez la wishlist de votre filleul et faites-vous plaisir." }
      }
    }
  },
  "CreateGroup": {
    "title": "Créer un groupe",
    "fields": {
      "groupName": "Nom du groupe",
      "budget": "Budget maximum (€)",
      "deadline": "Date limite"
    },
    "participants": {
      "add": "Ajouter un participant",
      "name": "Prénom",
      "email": "Email"
    },
    "submit": "Lancer le tirage 🎲"
  },
  "Draw": {
    "title": "Ton Secret Santa est...",
    "giftIdeas": "Idées cadeaux",
    "affiliateBadge": "Coup de cœur 🎁",
    "trendingBadge": "Tendance ✨",
    "addIdea": "Ajouter mes propres idées"
  },
  "Wishlist": {
    "title": "Ma wishlist",
    "addItem": "Ajouter un souhait",
    "fields": {
      "title": "Nom du cadeau",
      "url": "Lien (optionnel)",
      "price": "Prix estimé",
      "priority": "Priorité"
    },
    "share": "Partager ma liste"
  }
}
```

```json
// messages/en.json — même structure, textes traduits
{
  "Metadata": {
    "title": "HoHoList — Organize your Secret Santa",
    "description": "Create your Secret Santa group in 2 minutes, draw names and share gift ideas."
  },
  "Home": {
    "hero": {
      "title": "Organize your Secret Santa in 2 minutes 🎅",
      "subtitle": "Invite your friends, draw names, share wishlists.",
      "cta": "Create a group"
    }
  }
}
```

---

## 6. SEO — Métadonnées, Open Graph, Twitter Card, JSON-LD

### Pattern `generateMetadata` par page

```tsx
// app/[locale]/page.tsx — Landing page complète

import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

interface Props {
  params: Promise<{ locale: string }>;
}

// ── Métadonnées SEO ───────────────────────────────────────────────────────────
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://hoholist.com';
  const pageUrl = locale === 'fr' ? baseUrl : `${baseUrl}/${locale}`;

  return {
    title: t('title'),
    description: t('description'),

    // ── Open Graph (Facebook, LinkedIn, WhatsApp, iMessage...) ───────────────
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: pageUrl,
      siteName: 'HoHoList',
      images: [
        {
          url: `${baseUrl}/og/home-${locale}.png`, // Image OG par locale
          width: 1200,
          height: 630,
          alt: t('title'),
        }
      ],
      locale,
      type: 'website',
    },

    // ── Twitter Card ──────────────────────────────────────────────────────────
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [`${baseUrl}/og/home-${locale}.png`],
    },

    // ── Hreflang + Canonical (crucial pour SEO multilingue) ───────────────────
    // Indique à Google que /fr et /en sont la même page en deux langues.
    // x-default = la version à servir si aucune locale ne correspond.
    alternates: {
      canonical: pageUrl,
      languages: {
        'fr': baseUrl,               // /fr sans préfixe (localePrefix: as-needed)
        'en': `${baseUrl}/en`,
        'x-default': baseUrl,
      }
    },

    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

// ── JSON-LD Schema.org ────────────────────────────────────────────────────────
// Injecté directement dans le rendu serveur via dangerouslySetInnerHTML.
// Pas besoin de next/script ici — le script est statique et non-bloquant.
function WebsiteJsonLd({ locale }: { locale: string }) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://hoholist.com';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'HoHoList',
    url: baseUrl,
    description: 'Organisez votre Secret Santa en ligne facilement',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'All',
    inLanguage: locale,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR'
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'HoHoList', item: baseUrl }
      ]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// ── Page RSC ──────────────────────────────────────────────────────────────────
export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Home' });

  return (
    <>
      <WebsiteJsonLd locale={locale} />
      <main>
        <h1>{t('hero.title')}</h1>
        <p>{t('hero.subtitle')}</p>
        {/* ... */}
      </main>
    </>
  );
}
```

### JSON-LD par type de page

| Page | Schema type |
|---|---|
| Landing `/` | `WebApplication` |
| Page tirage `/draw/[token]` | `Event` (optionnel) |
| Wishlist `/wishlist/[token]` | `ItemList` |
| FAQ (si présente) | `FAQPage` |
| Suggestions cadeaux | `Product` par item |

---

## 7. Thème — globals.css

```css
@import "tailwindcss";

@custom-variant dark (&:is(.dark *));

:root {
  /* Fond crème ivoire chaud */
  --background: oklch(0.97 0.012 85);
  --foreground: oklch(0.15 0 0);

  /* Cards blanc neige légèrement chaud */
  --card: oklch(0.99 0.005 85);
  --card-foreground: oklch(0.15 0 0);
  --popover: oklch(0.99 0.005 85);
  --popover-foreground: oklch(0.15 0 0);

  /* Primary : Rouge Noël doux */
  --primary: oklch(0.58 0.19 25);
  --primary-foreground: oklch(1 0 0);

  /* Secondary : Vert sapin doux */
  --secondary: oklch(0.55 0.15 155);
  --secondary-foreground: oklch(1 0 0);

  /* Muted : gris neige */
  --muted: oklch(0.94 0.005 85);
  --muted-foreground: oklch(0.45 0 0);

  /* Accent : Or chaud */
  --accent: oklch(0.80 0.14 85);
  --accent-foreground: oklch(0.15 0 0);

  --destructive: oklch(0.55 0.20 25);
  --destructive-foreground: oklch(1 0 0);

  --border: oklch(0.15 0 0);
  --input: oklch(0.55 0 0);
  --ring: oklch(0.65 0.14 25);

  /* Charts palette Noël */
  --chart-1: oklch(0.58 0.19 25);   /* rouge */
  --chart-2: oklch(0.55 0.15 155);  /* vert */
  --chart-3: oklch(0.80 0.14 85);   /* or */
  --chart-4: oklch(0.65 0.18 350);  /* rose hivernal */
  --chart-5: oklch(0.72 0.12 200);  /* bleu givré */

  /* Typographie */
  --font-sans: DM Sans, sans-serif;
  --font-display: Fredoka, sans-serif; /* titres cartoon */
  --font-mono: Space Mono, monospace;

  --radius: 1rem;

  /* Shadows offset cartoon (pas de blur — effet illustratif) */
  --shadow-sm: 2px 2px 0px 0px oklch(0.15 0 0 / 0.08);
  --shadow: 3px 3px 0px 0px oklch(0.15 0 0 / 0.10);
  --shadow-md: 4px 4px 0px 0px oklch(0.15 0 0 / 0.10);
  --shadow-lg: 6px 6px 0px 0px oklch(0.15 0 0 / 0.12);
  --shadow-xl: 8px 8px 0px 0px oklch(0.15 0 0 / 0.12);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  --font-sans: var(--font-sans);
  --font-display: var(--font-display);
  --font-mono: var(--font-mono);

  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground font-sans;
  }
  h1, h2, h3 {
    /* Les titres utilisent Fredoka par défaut */
    font-family: var(--font-display);
  }
}
```

---

## 8. Zones de publicité — conventions

```tsx
// Toujours labellisées, jamais intrusives
// Dimensions standards : 728×90 desktop, 320×50 mobile, 300×250 rectangle

export function AdBanner({ slot }: { slot: string }) {
  return (
    <div className="my-6 flex flex-col items-center gap-1">
      {/* Label obligatoire pour la transparence et la conformité */}
      <span className="text-xs text-muted-foreground uppercase tracking-wide">
        Publicité
      </span>
      <div
        className="ad-banner w-full max-w-[728px] h-[90px] bg-muted rounded-lg
                   flex items-center justify-center text-muted-foreground text-sm"
        data-ad-slot={slot}
      >
        {/* Emplacement Google AdSense / autre régie */}
      </div>
    </div>
  );
}
```

---

## 9. Liens affiliés — conventions

```tsx
// Toujours rel="sponsored noopener", data-affiliate pour tracking
<a
  href={affiliateUrl}
  rel="sponsored noopener noreferrer"
  target="_blank"
  data-affiliate="true"
>
  Voir le produit
</a>
```

---

## 10. Checklist SEO par page

- [ ] `generateMetadata` avec `title`, `description`, `openGraph`, `twitter`, `alternates`
- [ ] `alternates.languages` avec toutes les locales + `x-default`
- [ ] JSON-LD adapté au type de page
- [ ] Texte principal rendu en RSC (pas de `useEffect` pour le contenu visible)
- [ ] Images avec `alt` descriptif et traduit
- [ ] `<h1>` unique par page
- [ ] `rel="sponsored noopener"` sur tous les liens affiliés
- [ ] Label "Publicité" sur toutes les zones d'annonces