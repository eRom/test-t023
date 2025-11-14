import { PrismaClient } from "@prisma/client"
import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { config } from "dotenv"
import { resolve } from "path"

// Charger les variables d'environnement
config({ path: resolve(process.cwd(), ".env.local") })
config({ path: resolve(process.cwd(), ".env") })
const dbUrl = "xxx"
if (!dbUrl || (!dbUrl.startsWith("postgresql://") && !dbUrl.startsWith("postgres://"))) {
  console.error("❌ Erreur: DATABASE_URL doit commencer par 'postgresql://' ou 'postgres://'")
  console.error(`   Valeur actuelle: ${dbUrl.substring(0, 30)}...`)
  console.error(`   Longueur: ${dbUrl.length}`)
  process.exit(1)
}

console.log("✅ DATABASE_URL chargé et valide")

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: dbUrl,
    },
  },
})

// Créer une instance Better Auth pour utiliser la fonction de hash
const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  secret: process.env.BETTER_AUTH_SECRET || "demo-secret-key",
  baseURL: process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  basePath: "/api/auth",
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false, // Désactiver temporairement pour le script
  },
})

async function createDemoUser() {
  const email = "test@gmail.com"
  const password = ""

  try {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email },
      include: { accounts: true },
    })

    if (existingUser) {
      console.log("⚠️  L'utilisateur existe déjà, suppression...")
      await prisma.user.delete({
        where: { email },
      })
    }

    // Utiliser l'API Better Auth pour créer l'utilisateur avec le bon hash
    // Cela garantit que le mot de passe est hashé avec scrypt comme Better Auth le fait
    const headers = new Headers()
    headers.set("content-type", "application/json")
    
    const result = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name: "Utilisateur de démo",
      },
      headers,
    })

    if (!result) {
      throw new Error("Échec de la création de l'utilisateur via Better Auth")
    }

    // Mettre à jour l'emailVerified à true
    await prisma.user.update({
      where: { email },
      data: {
        emailVerified: true,
      },
    })

    console.log("✅ Utilisateur de démo créé avec succès!")
    console.log(`   Email: ${email}`)
    console.log(`   Mot de passe: ${password}`)
    console.log(`   Email vérifié: Oui`)
  } catch (error: any) {
    if (error?.code === "P2021") {
      console.error("❌ Erreur: Les tables n'existent pas dans la base de données")
      console.error("   Exécutez d'abord: npm run db:migrate")
      process.exit(1)
    }
    console.error("❌ Erreur lors de la création de l'utilisateur:", error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

createDemoUser()

