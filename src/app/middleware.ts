"use server";
import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import { type NextRequest } from "next/server";
import { cookies } from "next/headers";

const HQ_ALLOWED_EMAIL = process.env.HQ_ALLOWED_EMAIL;

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isHqPath = path.startsWith("/hq");

  if (isHqPath) {
    const response = NextResponse.next();
    // Noindex header for private HQ section
    response.headers.set("X-Robots-Tag", "noindex, nofollow");

    // Email allow-list check
    if (HQ_ALLOWED_EMAIL) {
      const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
        {
          cookies: {
            getAll: () => cookies().getAll(),
          },
        }
      );
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user?.email || session.user.email !== HQ_ALLOWED_EMAIL) {
        // Redirect unauthenticated / wrong-user to home
        return NextResponse.redirect(new URL("/", request.url));
      }
    }

    return response;
  }
}

export const config = {
  matcher: ["/hq/:(.*)", "/((?!api|_next/static|_next/image|favicon.ico).*)"],
};