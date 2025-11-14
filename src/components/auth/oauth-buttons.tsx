"use client"

import { Button } from "@/components/ui/button"
import { Github, Mail } from "lucide-react"
import { useTransition } from "react"
import { authClient } from "@/lib/auth-client"

export function OAuthButtons() {
  const [isPending, startTransition] = useTransition()

  const handleOAuth = (provider: "google" | "github") => {
    startTransition(async () => {
      // Utiliser le client Better Auth pour initier la connexion OAuth
      await authClient.signIn.social({
        provider,
        callbackURL: "/",
      })
    })
  }

  return (
    <div className="flex flex-col gap-3">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => handleOAuth("google")}
        disabled={isPending}
        aria-busy={isPending}
        aria-label={isPending ? "Connexion en cours..." : "Se connecter avec Google"}
      >
        <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
        {isPending ? "Connexion..." : "Continuer avec Google"}
      </Button>
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => handleOAuth("github")}
        disabled={isPending}
        aria-busy={isPending}
        aria-label={isPending ? "Connexion en cours..." : "Se connecter avec GitHub"}
      >
        <Github className="mr-2 h-4 w-4" aria-hidden="true" />
        {isPending ? "Connexion..." : "Continuer avec GitHub"}
      </Button>
    </div>
  )
}

