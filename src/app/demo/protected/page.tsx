import { getCurrentUser, signOut } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Page Démo Protégée",
  description: "Cette page nécessite une authentification",
};

export default async function ProtectedDemoPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login?redirect=/demo/protected");
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <Card className="mx-auto max-w-2xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">
            Page Démo Protégée
          </CardTitle>
          <CardDescription>
            Cette page est protégée et nécessite une authentification.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="rounded-lg bg-green-50 p-4 dark:bg-green-950/20">
            <p className="text-sm font-medium text-green-900 dark:text-green-100">
              ✅ Authentification réussie ! Vous avez accès à cette page
              protégée.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold">
              Informations de votre compte
            </h2>
            <div className="space-y-2 rounded-lg border p-4">
              <div>
                <span className="font-medium">Email : </span>
                <span>{user.email}</span>
              </div>
              {user.name && (
                <div>
                  <span className="font-medium">Nom : </span>
                  <span>{user.name}</span>
                </div>
              )}
              {user.id && (
                <div>
                  <span className="font-medium">ID : </span>
                  <span className="font-mono text-sm">{user.id}</span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-muted rounded-lg p-4">
            <p className="text-muted-foreground text-sm">
              Cette page démontre la protection d'une route avec Server Actions.
              Si vous n'étiez pas connecté, vous auriez été redirigé vers la
              page de connexion.
            </p>
          </div>

          <div className="flex gap-4">
            <form
              action={async () => {
                "use server";
                const result = await signOut();
                if (result.success) {
                  redirect("/");
                }
              }}
            >
              <Button
                type="submit"
                variant="destructive"
                aria-label="Se déconnecter"
              >
                Se déconnecter
              </Button>
            </form>
            <Button asChild variant="outline">
              <Link href="/demo/public" aria-label="Aller à la page publique">
                Page publique
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/" aria-label="Retour à l'accueil">
                Retour à l'accueil
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
