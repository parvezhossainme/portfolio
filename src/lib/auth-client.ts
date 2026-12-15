"use client";

import { createAuthClient } from "better-auth/react";

const isLocalhost =
  typeof window !== "undefined" &&
  ["localhost", "127.0.0.1"].includes(window.location.hostname);

export const authClient = createAuthClient({
  baseURL: isLocalhost
    ? window.location.origin
    : process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "https://parvezhossainme.com",
});

export const { signIn, signOut, signUp, useSession } = authClient;
