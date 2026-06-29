import { NextRequest, NextResponse } from "next/server";

/**
 * Matches phone-class User-Agents only (iPhone/iPod, Android phones,
 * Windows Phone, BlackBerry, etc). Deliberately does NOT match tablets:
 *
 * - iPad: reports a desktop "Macintosh" UA on iPadOS 13+, so it never
 *   matches this pattern and falls through to the existing "/" experience.
 * - Android tablets: the regex requires the literal "Mobile" token after
 *   "Android", which Android's own browsers only add on phone-sized
 *   devices — Android tablets omit it.
 *
 * This intentionally mirrors the ticket's actual requirement: tablets and
 * desktop both render the *same* existing "/" page (which already adapts
 * itself responsively via Tailwind's md:/lg: breakpoints), so the only
 * routing decision that matters here is binary — phone vs. everything else.
 */
const PHONE_USER_AGENT_PATTERN =
  /iPhone|iPod|Android.*Mobile|Windows Phone|BlackBerry|IEMobile|Opera Mini/i;

export function middleware(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") ?? "";

  if (PHONE_USER_AGENT_PATTERN.test(userAgent)) {
    // Rewrite (not redirect): the browser keeps showing "/", but the
    // response served is the existing mobile POS at /mobile. No visible
    // redirect hop, no flash of the desktop UI first.
    const url = request.nextUrl.clone();
    url.pathname = "/mobile";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

// Only run this check for the root path. /mobile, /mobile/checkout,
// /mobile/success, static assets, etc. are untouched and keep working
// exactly as before for direct/manual navigation and testing.
export const config = {
  matcher: "/",
};
