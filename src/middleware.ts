import { NextResponse, NextRequest } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
    const { pathname, searchParams } = request.nextUrl;
    console.log("PROXY:", pathname, "variant:", searchParams.get("variant") ?? "default");
    
    // Ignore everything except /home
    if (process.env.USE_PROXY === "false" || pathname !== "/home") {
      return NextResponse.next();
    }
  
    let url;  
    if (searchParams.get("variant") === "b") {
      url = new URL("/home/b", request.url);
    } else {
      url = new URL("/home/a", request.url);
    }
    
    return NextResponse.rewrite(url);
}
 
// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }
 
export const config = {
    matcher: [
      "/",
      "/((?!api/(?!editing/)|\\.well-known/|sitemap|robots|llms|_next/|healthz|admin|sitecore/api/|-/|favicon.ico|sc_logo.svg|ai/|assets/|fonts/|.*svg).*)",
    ],
}