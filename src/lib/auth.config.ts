import type { NextAuthConfig } from "next-auth";

export const authConfig: NextAuthConfig = {
  providers: [],
  pages:{ 
    signIn: "/login",
},
  callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const isOnLogin = request.nextUrl.pathname.startsWith("/login");
      const isOnRegister = request.nextUrl.pathname.startsWith("/register");

      if (isOnLogin || isOnRegister) return true;

      return isLoggedIn;
    },
  },
};