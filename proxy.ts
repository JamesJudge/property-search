import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { decodeJwt } from "jose";

export async function proxy(request: NextRequest) {
    console.log('Hit proxy');
    const url = new URL(request.url);
    
    if(request.method === "POST"){
        // If the request is a POST request, allow it to proceed without authentication
        return NextResponse.next();
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("firebaseAuthToken")?.value;
    const refreshToken = cookieStore.get("firebaseAuthRefreshToken")?.value;

    if(!token || token == "" || !refreshToken){
        // If the user is not authenticated, redirect to the login page
        console.log("No valid token");
        if(!request.nextUrl.pathname.startsWith('/login')){
            return NextResponse.redirect(new URL("/login", request.url));
        }else{
            return NextResponse.next();
        }
    }

    const decodedToken = decodeJwt(token);
    
    if(request.url.indexOf('admin') > -1){
        if(!decodedToken.admin){
            return NextResponse.redirect(new URL("/property-search", request.url));
        }
    }

    if(request.nextUrl.pathname.startsWith('/login')){
        console.log("On login page");
        if(!!decodedToken.admin){
            return NextResponse.redirect(new URL("/admin-dashboard", request.url));
        }else{
            return NextResponse.redirect(new URL("/property-search", request.url));
        }
    }

    if(request.nextUrl.pathname == '/' || request.nextUrl.pathname == ''){
        return NextResponse.redirect(new URL("/property-search", request.url));
    }
    console.log(request.nextUrl.pathname);
    // If the user is authenticated, allow access to the requested page
    return NextResponse.next();
}   

export const config = {
    matcher: ["/admin-dashboard","/admin-dashboard/:path*","/login", "/"],
};