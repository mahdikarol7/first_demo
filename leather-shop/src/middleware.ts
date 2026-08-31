import { auth } from "./auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isAuthPage = req.nextUrl.pathname === "/sign-in" || req.nextUrl.pathname === "/sign-up"
  const isProtectedPage = req.nextUrl.pathname.startsWith("/account") || req.nextUrl.pathname.startsWith("/checkout")

  if (isProtectedPage && !isLoggedIn) {
    return NextResponse.redirect(new URL("/sign-in", req.nextUrl.origin))
  }

  if (isAuthPage && isLoggedIn) {
    return NextResponse.redirect(new URL("/", req.nextUrl.origin))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/account/:path*", "/checkout/:path*", "/sign-in", "/sign-up"],
}
