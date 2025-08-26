import { getToken, GetTokenParams } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
	const { pathname } = request.nextUrl;

	let params: GetTokenParams = {
		req: request,
		secret: process.env.AUTH_SECRET ?? "secret"
	};

	if (process.env.NODE_ENV === "production") {
		params = {
			...params,
			cookieName: "__Secure-authjs.session-token"
		};
	}

	const token = await getToken(params);

	const protectedRoutes = ["/chats"];

	if (
		protectedRoutes.some((route) =>
			pathname.startsWith(route.replace(":path*", ""))
		)
	) {
		if(!token){
			const url = new URL("/error", request.url)
			url.searchParams.set("error", "Недостаточно прав")

			return NextResponse.redirect(url)
		}
	}

	return NextResponse.next();
}

export const config = {
  matcher: ["/chats"]
};
