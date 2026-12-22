import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Locale OG/Twitter images must not be redirected (crawlers expect a 200).
  matcher: [
    "/((?!api|_next|_vercel|.*opengraph-image|.*twitter-image|.*\\..*).*)",
  ],
};
