import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  // Proxy léger uniquement pour les routes API d'authentification
  // Ne pas alourdir avec d'autres logiques
  const { pathname } = request.nextUrl;

  // Laisser passer toutes les routes API d'authentification
  if (pathname.startsWith("/api/auth/")) {
    return NextResponse.next();
  }

  // Pour toutes les autres routes, continuer normalement
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
