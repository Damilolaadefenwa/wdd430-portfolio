/* This file holds configuration that is safe to run in middleware. 
It must not import Node.js-only APIs like  */

import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isProtected = nextUrl.pathname.startsWith('/dashboard');

      if (isProtected) {
        if (isLoggedIn) return true;
        return false; // Redirects unauthenticated users to /login
      }

      if (isLoggedIn && nextUrl.pathname === '/login') {
        return Response.redirect(new URL('/dashboard/projects', nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;