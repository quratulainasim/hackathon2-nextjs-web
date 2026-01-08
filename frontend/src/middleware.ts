import { auth } from "@/lib/auth";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// Force Node.js runtime for middleware (required for postgres driver)
export const runtime = "nodejs";

export default async function middleware(request: NextRequest) {
	try {
		// Get the session token from cookies directly - need to use request cookies
		const token = request.cookies.get("better-auth.session_token")?.value ||
					request.cookies.get("__better-auth.session_token")?.value;

		if (!token && isProtectedRoute(request.nextUrl.pathname)) {
			return NextResponse.redirect(new URL("/signin", request.url));
		}

		// If we have a token but it might be expired, let the page load
		// and let the frontend handle the session validation
	} catch (error) {
		console.error("Middleware session check failed:", error);
		// If session check fails and accessing protected route, redirect to sign in
		if (isProtectedRoute(request.nextUrl.pathname)) {
			return NextResponse.redirect(new URL("/signin", request.url));
		}
	}

	return NextResponse.next();
}

// Helper function to determine if a route is protected
function isProtectedRoute(pathname: string): boolean {
	const protectedPaths = ["/dashboard", "/tasks", "/settings"];
	return protectedPaths.some(protectedPath =>
		pathname.startsWith(protectedPath)
	);
}

export const config = {
	matcher: ["/dashboard/:path*", "/tasks/:path*", "/settings/:path*"],
};
