"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { signUp } from "@/actions/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { OAuthButtons } from "./oauth-buttons"
import { toast } from "sonner"

export function SignupForm() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await signUp(formData)
      if (result.success) {
        toast.success("Inscription réussie ! Vérifiez votre email pour confirmer votre compte.")
        router.push("/")
        router.refresh()
      } else {
        toast.error(result.error)
      }
    })
  }

  return (
    <form action={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Nom (optionnel)</Label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="Votre nom"
          aria-label="Nom"
          disabled={isPending}
          autoComplete="name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email *</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="votre@email.com"
          required
          aria-label="Adresse email"
          aria-required="true"
          disabled={isPending}
          autoComplete="email"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Mot de passe *</Label>
        <Input
          id="password"
          name="password"
          type="password"
          placeholder="••••••••"
          required
          aria-label="Mot de passe"
          aria-required="true"
          disabled={isPending}
          autoComplete="new-password"
          minLength={8}
        />
        <p className="text-xs text-muted-foreground">
          Le mot de passe doit contenir au moins 8 caractères
        </p>
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={isPending}
        aria-busy={isPending}
        aria-label={isPending ? "Inscription en cours..." : "S'inscrire"}
      >
        {isPending ? "Inscription..." : "S'inscrire"}
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Ou continuer avec
          </span>
        </div>
      </div>

      <OAuthButtons />
    </form>
  )
}

