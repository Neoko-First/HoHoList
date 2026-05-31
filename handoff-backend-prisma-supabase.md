# HoHoList — Handoff Backend, Prisma & Supabase

> Stack : Next.js 15 Route Handlers · Supabase (PostgreSQL + Auth) · Prisma ORM · TypeScript strict · Zod

---

## 1. Architecture des responsabilités

```
Supabase Auth  →  sessions, JWT, email/password, confirmation email
Prisma ORM     →  schéma, migrations, toutes les requêtes métier
Route Handlers →  endpoints API, orchestration auth + data, validation Zod
```

> **Règle d'or** : le client Supabase JS ne sert qu'à `signUp`, `signIn`, `signOut`
> et `getUser`. Tout le reste (CRUD métier) passe exclusivement par Prisma.
> Ne jamais mélanger les deux pour accéder aux données.

---

## 2. Structure des dossiers

```
app/
└── api/
    ├── auth/
    │   ├── signin/route.ts           # POST — connexion email/password
    │   ├── signup/route.ts           # POST — inscription
    │   └── signout/route.ts          # POST — déconnexion
    ├── groups/
    │   ├── route.ts                  # GET (mes groupes) · POST (créer)
    │   └── [groupId]/
    │       ├── route.ts              # GET · PATCH · DELETE
    │       └── draw/route.ts         # POST — lancer le tirage
    ├── participants/
    │   └── [token]/route.ts          # GET — page participante via token magique
    └── wishlists/
        ├── route.ts                  # POST — ajouter un item
        └── [token]/route.ts          # GET — lire une wishlist

lib/
├── prisma.ts                         # Singleton client Prisma
├── supabase/
│   ├── server.ts                     # Client Supabase SSR (RSC, Route Handlers)
│   └── client.ts                     # Client Supabase browser (auth UI uniquement)
└── auth/
    └── session.ts                    # Helper getCurrentUser()

prisma/
├── schema.prisma
└── migrations/

.env.local
```

---

## 3. Variables d'environnement

```bash
# .env.local

# Supabase — URL et clés du projet
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...        # Clé publique (safe côté client)
SUPABASE_SERVICE_ROLE_KEY=eyJ...            # Clé admin (JAMAIS exposée côté client)

# Prisma — deux URLs nécessaires avec Supabase
# PORT 6543 = pgBouncer (connection pooling) → pour toutes les requêtes applicatives
DATABASE_URL=postgresql://postgres.[ref]:[password]@aws-0-eu-west-3.pooler.supabase.com:6543/postgres?pgbouncer=true

# PORT 5432 = connexion directe → uniquement pour prisma migrate (bypass pgBouncer)
# pgBouncer ne supporte pas les transactions de migration
DIRECT_URL=postgresql://postgres.[ref]:[password]@aws-0-eu-west-3.pooler.supabase.com:5432/postgres

# URL publique du site (pour les emails, liens magiques...)
NEXT_PUBLIC_BASE_URL=https://hoholist.com
```

---

## 4. Schéma Prisma

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL") // Bypass pgBouncer pour les migrations
}

// ─── Utilisateur ──────────────────────────────────────────────────────────────
// Le mot de passe n'est PAS stocké ici — Supabase Auth le gère dans auth.users.
// On garde uniquement une référence à l'UUID Supabase pour lier les données métier.
model User {
  id        String   @id @default(uuid()) // Même UUID que auth.users.id dans Supabase
  email     String   @unique
  name      String?
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")

  ownedGroups  Group[]       @relation("GroupOwner")
  participants Participant[]

  @@map("users")
}

// ─── Groupe Secret Santa ──────────────────────────────────────────────────────
model Group {
  id       String    @id @default(cuid())
  name     String
  // Budget stocké en CENTIMES pour éviter les erreurs d'arrondi float
  // ex: 5000 = 50,00 €
  budget   Int?
  drawDate DateTime? @map("draw_date")
  isDrawn  Boolean   @default(false) @map("is_drawn")
  createdAt DateTime @default(now()) @map("created_at")

  ownerId String @map("owner_id")
  owner   User   @relation("GroupOwner", fields: [ownerId], references: [id])

  participants Participant[]

  @@map("groups")
}

// ─── Participant ──────────────────────────────────────────────────────────────
// Un participant = une personne dans un groupe.
// Il peut avoir un compte (userId) ou être juste invité par email (sans compte).
model Participant {
  id    String @id @default(cuid())
  name  String
  email String

  // Token unique envoyé par email — permet d'accéder à la page de tirage
  // sans créer de compte. Même les non-inscrits peuvent participer.
  accessToken String @unique @default(cuid()) @map("access_token")

  // Lien optionnel vers un compte User si la personne s'est inscrite
  userId String? @map("user_id")
  user   User?   @relation(fields: [userId], references: [id])

  groupId String @map("group_id")
  group   Group  @relation(fields: [groupId], references: [id], onDelete: Cascade)

  // Qui ce participant doit offrir (rempli après le tirage)
  // Relation auto-référentielle sur le même modèle
  assignedToId String?      @map("assigned_to_id")
  assignedTo   Participant? @relation("Assignment", fields: [assignedToId], references: [id])
  assignedBy   Participant? @relation("Assignment")

  wishlistItems WishlistItem[]

  createdAt DateTime @default(now()) @map("created_at")

  // Un email ne peut apparaître qu'une fois par groupe
  @@unique([groupId, email])
  @@map("participants")
}

// ─── Item de Wishlist ─────────────────────────────────────────────────────────
model WishlistItem {
  id            String  @id @default(cuid())
  title         String
  url           String? // Lien affilié ou standard
  // Prix en centimes (même convention que budget)
  estimatedPrice Int?   @map("estimated_price")
  priority      Int     @default(1) // 1 à 5 étoiles
  isAffiliate   Boolean @default(false) @map("is_affiliate")

  participantId String      @map("participant_id")
  participant   Participant @relation(fields: [participantId], references: [id], onDelete: Cascade)

  createdAt DateTime @default(now()) @map("created_at")

  @@map("wishlist_items")
}
```

---

## 5. Clients Prisma et Supabase

### `lib/prisma.ts`

```ts
import { PrismaClient } from '@prisma/client';

// Singleton pour éviter de créer une nouvelle connexion à chaque
// hot-reload en développement (problème classique avec Next.js)
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    // En dev, log les requêtes SQL pour débugger facilement
    log: process.env.NODE_ENV === 'development' ? ['query', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
```

### `lib/supabase/server.ts`

```ts
// Client Supabase pour Server Components et Route Handlers.
// Lit et écrit les cookies de session automatiquement via @supabase/ssr.
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        },
      },
    }
  );
}
```

### `lib/supabase/client.ts`

```ts
// Client Supabase pour les Client Components (auth UI uniquement).
// createBrowserClient gère automatiquement la persistance de session.
import { createBrowserClient } from '@supabase/ssr';

export function createSupabaseBrowserClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

### `lib/auth/session.ts`

```ts
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { prisma } from '@/lib/prisma';

// Helper central pour récupérer l'utilisateur connecté côté serveur.
// Utilisé dans tous les Route Handlers qui nécessitent une authentification.
export async function getCurrentUser() {
  const supabase = await createSupabaseServerClient();

  // getUser() vérifie le JWT côté serveur (plus sûr que getSession())
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) return null;

  // upsert = crée le profil Prisma au premier login, le retourne ensuite.
  // Synchronise l'UUID Supabase avec notre table users.
  const dbUser = await prisma.user.upsert({
    where: { id: user.id },
    update: {},
    create: {
      id: user.id, // Même UUID que Supabase Auth — clé de liaison
      email: user.email!,
    },
  });

  return dbUser;
}
```

---

## 6. Route Handlers

### Auth — `app/api/auth/signin/route.ts`

```ts
import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { z } from 'zod';

const SignInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = SignInSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    // Ne pas exposer le détail de l'erreur Supabase au client
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  return NextResponse.json({ user: data.user });
}
```

### Groupes — `app/api/groups/route.ts`

```ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth/session';
import { z } from 'zod';

const CreateGroupSchema = z.object({
  name: z.string().min(1).max(50),
  budget: z.number().int().positive().optional(), // En centimes
  drawDate: z.string().datetime().optional(),
  participants: z
    .array(z.object({
      name: z.string().min(1),
      email: z.string().email(),
    }))
    .min(2, 'Il faut au moins 2 participants'),
});

// POST /api/groups — Créer un groupe avec ses participants
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const parsed = CreateGroupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
  }

  const { name, budget, drawDate, participants } = parsed.data;

  // Transaction = le groupe ET les participants sont créés ensemble.
  // Si une erreur survient, rien n'est persisté (atomicité).
  const group = await prisma.$transaction(async (tx) => {
    return tx.group.create({
      data: {
        name,
        budget,
        drawDate: drawDate ? new Date(drawDate) : null,
        ownerId: user.id,
        participants: {
          // accessToken généré automatiquement par @default(cuid()) dans le schéma
          create: participants.map((p) => ({
            name: p.name,
            email: p.email,
          })),
        },
      },
      include: { participants: true },
    });
  });

  // TODO: envoyer les emails d'invitation avec le lien accessToken
  // (Resend, Sendgrid, ou Supabase Email Templates)

  return NextResponse.json(group, { status: 201 });
}

// GET /api/groups — Lister les groupes de l'utilisateur connecté
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const groups = await prisma.group.findMany({
    where: { ownerId: user.id },
    include: { _count: { select: { participants: true } } },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(groups);
}
```

### Tirage — `app/api/groups/[groupId]/draw/route.ts`

```ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth/session';

// POST /api/groups/[groupId]/draw — Effectuer le tirage au sort
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ groupId: string }> }
) {
  const { groupId } = await params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const group = await prisma.group.findUnique({
    where: { id: groupId },
    include: { participants: true },
  });

  if (!group) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  // Seul l'organisateur peut lancer le tirage
  if (group.ownerId !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  // Idempotence — on ne peut tirer qu'une fois
  if (group.isDrawn) {
    return NextResponse.json({ error: 'Already drawn' }, { status: 409 });
  }

  if (group.participants.length < 2) {
    return NextResponse.json({ error: 'Need at least 2 participants' }, { status: 422 });
  }

  // ── Algorithme de dérangement ────────────────────────────────────────────────
  // Un dérangement est une permutation où aucun élément n'est à sa place d'origine.
  // = personne ne peut tomber sur lui-même.
  // On boucle jusqu'à obtenir un dérangement valide (~63% de chance à chaque essai).
  const participantIds = group.participants.map((p) => p.id);
  const assignments = derange(participantIds);

  // Transaction = toutes les assignations se font ensemble ou pas du tout
  await prisma.$transaction([
    ...group.participants.map((p, i) =>
      prisma.participant.update({
        where: { id: p.id },
        data: { assignedToId: assignments[i] },
      })
    ),
    prisma.group.update({
      where: { id: groupId },
      data: { isDrawn: true },
    }),
  ]);

  // TODO: envoyer un email à chaque participant avec son lien unique
  // URL format: /draw/[accessToken]

  return NextResponse.json({ success: true });
}

// ── Fisher-Yates modifié pour produire un dérangement ────────────────────────
// On mélange aléatoirement et on recommence si quelqu'un tombe sur lui-même.
function derange(ids: string[]): string[] {
  const arr = [...ids];

  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // arr[i] === ids[i] signifie que la personne i s'est tirée elle-même
  } while (arr.some((id, i) => id === ids[i]));

  return arr;
}
```

### Page participante — `app/api/participants/[token]/route.ts`

```ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/participants/[token] — Accès sans compte via token magique
// Utilisé par la page /draw/[token] pour afficher le tirage
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;

  const participant = await prisma.participant.findUnique({
    where: { accessToken: token },
    include: {
      group: { select: { name: true, budget: true } },
      // Le filleul et sa wishlist
      assignedTo: {
        include: { wishlistItems: { orderBy: { priority: 'desc' } } }
      },
    },
  });

  if (!participant) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  // Ne pas exposer l'email ou l'accessToken du filleul
  const { assignedTo, group } = participant;
  return NextResponse.json({
    participantName: participant.name,
    group: { name: group.name, budget: group.budget },
    assignedTo: assignedTo
      ? {
          name: assignedTo.name,
          wishlistItems: assignedTo.wishlistItems,
        }
      : null,
    isDrawn: !!participant.assignedToId,
  });
}
```

---

## 7. Conventions importantes

### Montants monétaires

```ts
// Toujours stocker en centimes (Int), jamais en Float
// 50,00 € → 5000 en base

// Affichage côté client
const formatPrice = (cents: number, locale: string) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR' })
    .format(cents / 100);
```

### Validation systématique avec Zod

```ts
// Chaque Route Handler qui reçoit un body valide avec Zod avant de toucher Prisma
const parsed = MySchema.safeParse(body);
if (!parsed.success) {
  return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
}
// À partir d'ici, parsed.data est typé et sûr
```

### Sécurité des Route Handlers

```ts
// Pattern à respecter dans chaque handler protégé :
// 1. Vérifier l'auth
// 2. Vérifier que l'utilisateur est bien propriétaire de la ressource
// 3. Valider les inputs
// 4. Exécuter la requête Prisma

const user = await getCurrentUser();          // 1. Auth
if (!user) return 401;

const resource = await prisma.x.findUnique(); // 2. Ownership
if (resource.ownerId !== user.id) return 403;

const parsed = Schema.safeParse(body);        // 3. Validation
if (!parsed.success) return 422;

await prisma.x.update(...);                   // 4. Mutation
```

---

## 8. Commandes utiles

```bash
# Initialiser Prisma
npx prisma init

# Générer et appliquer une migration
npx prisma migrate dev --name init

# Régénérer le client Prisma après modif du schéma
npx prisma generate

# Explorer la base en local
npx prisma studio

# Installer les dépendances
npm install @supabase/ssr @supabase/supabase-js prisma @prisma/client zod
npm install -D prisma
```

---

## 9. Checklist avant mise en prod

- [ ] `DIRECT_URL` configuré pour que les migrations Prisma fonctionnent
- [ ] `DATABASE_URL` avec `?pgbouncer=true` et port 6543
- [ ] `SUPABASE_SERVICE_ROLE_KEY` absent du bundle client (pas de `NEXT_PUBLIC_`)
- [ ] Confirmation email activée dans Supabase Auth Dashboard
- [ ] RLS désactivé sur les tables Prisma (on gère les permissions dans les Route Handlers)
- [ ] Toutes les mutations dans des transactions Prisma
- [ ] Chaque Route Handler validé avec Zod avant toute requête en base
- [ ] Vérification du `ownerId` avant toute mutation de ressource
