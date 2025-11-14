import type { Metadata } from "next"
import Link from "next/link"
import { getCurrentUser } from "@/actions/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Page Démo Publique",
  description: "Cette page est accessible sans authentification",
}

export default async function PublicDemoPage() {
  const user = await getCurrentUser()

  return (
    <div className="container mx-auto py-16 px-4">
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Page Démo Publique</CardTitle>
          <CardDescription>
            Cette page est accessible à tous, même sans être connecté.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">
              Cette page démontre qu'une page peut être accessible publiquement sans
              authentification. Vous pouvez naviguer librement sur cette page.
            </p>
          </div>

          {user ? (
            <div className="space-y-4">
              <div className="rounded-lg bg-green-50 p-4 dark:bg-green-950/20">
                <p className="text-sm font-medium text-green-900 dark:text-green-100">
                  ✅ Vous êtes connecté en tant que : {user.email}
                </p>
              </div>
              <div className="flex gap-4">
                <Button asChild>
                  <Link href="/demo/protected" aria-label="Accéder à la page protégée">
                    Accéder à la page protégée
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/" aria-label="Retour à l'accueil">
                    Retour à l'accueil
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="rounded-lg bg-blue-50 p-4 dark:bg-blue-950/20">
                <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  ℹ️ Vous n'êtes pas connecté. Connectez-vous pour accéder à la page protégée.
                </p>
              </div>
              <div className="flex gap-4">
                <Button asChild>
                  <Link href="/login" aria-label="Se connecter">
                    Se connecter
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/" aria-label="Retour à l'accueil">
                    Retour à l'accueil
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}




