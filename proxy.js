import { updateSession } from "./app/lib/proxy";

export async function proxy(request) {
  return await updateSession(request);
}

export const config = {
    matcher: [
        "/",
        "/login",
        "/signup",
        "/dashboard/:path*",
        "/library/:path*",
        "/settings/:path*",
        "/search/:path*",
        "/watch/:path*"
    ],
};