# Projet

Un projet Next.js moderne avec système d'authentification intégré utilisant Better Auth, Prisma, et shadcn/ui.

## 🚀 Aperçu du Projet

Ce projet est une application web construite avec les meilleures pratiques modernes :

- **Framework**: Next.js 16+ avec App Router
- **Langage**: TypeScript
- **Base de données**: PostgreSQL avec Prisma ORM
- **Authentification**: Better Auth avec support OAuth
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Notifications**: Sonner (Shadcn/ui)
- **Accessibilité**: ARIA et WCAG 2.1 Level AA

## 📋 Prérequis

- Node.js 18+ ou 20+
- npm ou yarn
- PostgreSQL (base de données)
- Compte GitHub/OAuth (optionnel, pour authentification OAuth)

## 🛠️ Installation

### 1. Cloner le repository

```bash
git clone <repository-url>
cd neo-project-nextjs
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env.local` à la racine du projet :

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/neo_project"

# Authentication
BETTER_AUTH_SECRET="your-secret-key-here"
BETTER_AUTH_URL="http://localhost:3000"

# OAuth (Optionnel)
GITHUB_ID="your-github-oauth-id"
GITHUB_SECRET="your-github-oauth-secret"
```

### 4. Préparer la base de données

```bash
# Créer les tables
npx prisma migrate dev

# Générer le client Prisma
npx prisma generate
```

## 🚄 Démarrage Rapide

### Mode développement

```bash
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000)

### Build pour production

```bash
npm run build
npm run start
```

## 📁 Structure du Projet

```
src/
├── actions/              # Server Actions Next.js
│   ├── auth.ts          # Actions d'authentification
│   └── email.ts         # Actions d'email
├── app/                 # App Router
│   ├── (auth)/          # Groupe de routes authentifiées
│   │   ├── login/       # Page de connexion
│   │   └── signup/      # Page d'inscription
│   ├── api/             # API routes (OAuth)
│   │   └── auth/
│   ├── demo/            # Pages de démonstration
│   │   ├── public/      # Page publique
│   │   └── protected/   # Page protégée
│   └── globals.css      # Styles globaux
├── components/
│   ├── auth/            # Composants d'authentification
│   │   ├── login-form.tsx
│   │   ├── signup-form.tsx
│   │   └── oauth-buttons.tsx
│   ├── mails/           # Composants email
│   ├── ui/              # Composants shadcn/ui
│   └── theme-selector.tsx
├── config/              # Configuration
│   ├── site.ts         # Configuration du site
│   └── themes.ts       # Configuration des thèmes
├── hooks/               # Hooks personnalisés
│   └── use-color-theme.ts
├── lib/                 # Utilitaires
│   ├── auth.ts         # Configuration Better Auth
│   ├── auth-client.ts  # Client authentification
│   ├── prisma.ts       # Client Prisma
│   ├── theme-utils.ts  # Utilitaires thème
│   └── utils.ts        # Utilitaires généraux
└── providers/           # Providers React
    └── theme-provider.tsx

prisma/
├── schema.prisma        # Schéma de base de données
└── migrations/          # Historique des migrations
```

## 🔧 Scripts Disponibles

```bash
# Développement
npm run dev              # Démarrer le serveur développement
npm run build            # Builder pour production
npm run start            # Démarrer le serveur production

# Base de données
npx prisma migrate dev   # Créer et appliquer migrations
npx prisma studio       # Ouvrir l'interface Prisma Studio
npx prisma generate     # Générer le client Prisma

# Linting et Formatting
npm run lint             # Vérifier le linting
npm run format           # Formater le code (si configuré)

# UI Components
npx shadcn@latest add <component>  # Ajouter un composant shadcn/ui
```

## 🔐 Système d'Authentification

### Routes d'authentification

- **POST** `/api/auth/sign-up` - Créer un compte
- **POST** `/api/auth/sign-in` - Se connecter
- **POST** `/api/auth/sign-out` - Se déconnecter
- **POST** `/api/auth/reset-password` - Réinitialiser le mot de passe
- **GET** `/api/auth/session` - Récupérer la session actuelle

### Pages d'authentification

- `/login` - Page de connexion
- `/signup` - Page d'inscription

### Formulaires et Composants

- `components/auth/login-form.tsx` - Formulaire de connexion
- `components/auth/signup-form.tsx` - Formulaire d'inscription
- `components/auth/oauth-buttons.tsx` - Boutons OAuth

## 🎨 Système de Thème

Le projet supporte les thèmes clair/sombre :

- Configuration en `src/config/themes.ts`
- Provider en `src/providers/theme-provider.tsx`
- Hook personnalisé en `src/hooks/use-color-theme.ts`
- Sélecteur de thème en `src/components/theme-selector.tsx`

## ♿ Accessibilité

Tous les composants suivent les standards WCAG 2.1 Level AA :

- ✅ Attributs ARIA appropriés
- ✅ Support clavier complet
- ✅ Labels associés aux inputs
- ✅ Gestion des erreurs accessible
- ✅ États de chargement avec `aria-busy`
- ✅ Messages d'alerte avec `role="alert"`

Exemple :
```tsx
<Button 
  variant="ghost" 
  size="icon"
  aria-label="Fermer la boîte de dialogue"
  onClick={handleClose}
>
  ✕
</Button>
```

## 📊 Base de Données

Schéma Prisma inclus dans `prisma/schema.prisma`

Modèles principaux :
- `User` - Utilisateurs
- `Account` - Comptes liés (OAuth)
- `Session` - Sessions utilisateur
- `VerificationToken` - Tokens de vérification

Pour accéder à l'interface Prisma Studio :
```bash
npx prisma studio
```

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
npm i -g vercel
vercel
```

### Autres plateformes

1. Builder l'application : `npm run build`
2. Configurer les variables d'environnement
3. Déployer le répertoire `dist` ou utiliser Docker

## 📦 Dépendances Principales

- **next**: Framework React
- **typescript**: Typage statique
- **prisma**: ORM pour base de données
- **better-auth**: Authentification
- **tailwindcss**: Styling
- **react-hook-form**: Gestion de formulaires
- **zod**: Validation de schémas
- **shadcn/ui**: Composants UI
- **sonner**: Notifications toast
- **lucide-react**: Icônes

Pour la liste complète, voir `package.json`

## 🛡️ Sécurité

- Authentification sécurisée avec Better Auth
- Hachage des mots de passe avec bcrypt
- Tokens JWT signés
- Protection CSRF
- Validation des entrées avec Zod
- Server Actions pour les mutations de données

## 📝 Bonnes Pratiques

### Ajouter un composant shadcn/ui

```bash
npx shadcn@latest add <component_name>
```

Exemple :
```bash
npx shadcn@latest add dialog
npx shadcn@latest add alert
```

### Créer une Server Action

Créer un fichier dans `src/actions/` :

```typescript
"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const schema = z.object({
  name: z.string().min(1),
})

export async function createItem(formData: FormData) {
  try {
    const result = schema.safeParse({
      name: formData.get("name"),
    })

    if (!result.success) {
      return { success: false, error: "Validation failed" }
    }

    const item = await prisma.item.create({
      data: result.data,
    })

    revalidatePath("/items")
    return { success: true, data: item }
  } catch (error) {
    return { success: false, error: "Failed to create item" }
  }
}
```

## 🔄 Workflow de Développement

1. Créer une branche pour la feature : `git checkout -b feature/my-feature`
2. Faire les changements
3. Commiter : `git commit -m "feat: description"`
4. Pusher : `git push origin feature/my-feature`
5. Créer une Pull Request

## 📚 Documentation Supplémentaire

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Better Auth Docs](https://better-auth.com)
- [shadcn/ui Docs](https://ui.shadcn.com)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## 🐛 Signaler un Bug

Créer une issue avec :
- Description du bug
- Étapes pour reproduire
- Comportement attendu vs actual
- Environnement (OS, navigateur, version Node)

## 💡 Suggestions et Améliorations

Les suggestions sont bienvenues ! Créer une issue avec le label `enhancement`.

