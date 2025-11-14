"use server"

import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache"
import { headers } from "next/headers";
import { z } from "zod"

// Types de retour
export type AuthResult<T> =
  | { success: true; data: T }
  | { success: false; error: string }

// Schémas de validation
const signUpSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(8, "Le mot de passe doit contenir au moins 8 caractères"),
  name: z.string().min(1, "Le nom est requis").optional(),
})

const signInSchema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(1, "Le mot de passe est requis"),
})

// Obtenir l'utilisateur actuel
export async function getCurrentUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  return session?.user ?? null
}

// Inscription Email/Password
export async function signUp(
  formData: FormData,
): Promise<AuthResult<{ user: { id: string; email: string } }>> {
  try {
    const validatedFields = signUpSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
      name: formData.get("name"),
    })

    if (!validatedFields.success) {
      return {
        success: false,
        error: validatedFields.error.issues[0]?.message || "Validation échouée",
      }
    }

    const result = await auth.api.signUpEmail({
      body: {
        email: validatedFields.data.email,
        password: validatedFields.data.password,
        name: validatedFields.data.name || "",
      },
      headers: await headers(),
    })

    if (!result) {
      return { success: false, error: "Échec de l'inscription" }
    }

    revalidatePath("/")
    return { success: true, data: result }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erreur inconnue",
    }
  }
}

// Connexion Email/Password
export async function signIn(
  formData: FormData,
): Promise<AuthResult<{ user: { id: string; email: string } }>> {
  try {
    const validatedFields = signInSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    })

    if (!validatedFields.success) {
      return {
        success: false,
        error: validatedFields.error.issues[0]?.message || "Validation échouée",
      }
    }

    const result = await auth.api.signInEmail({
      body: {
        email: validatedFields.data.email,
        password: validatedFields.data.password,
      },
      headers: await headers(),
    })

    if (!result) {
      return { success: false, error: "Email ou mot de passe incorrect" }
    }

    revalidatePath("/")
    return { success: true, data: result }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erreur inconnue",
    }
  }
}

// Déconnexion
export async function signOut(): Promise<AuthResult<null>> {
  try {
    await auth.api.signOut({
      headers: await headers(),
    })

    revalidatePath("/")
    return { success: true, data: null }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erreur lors de la déconnexion",
    }
  }
}

