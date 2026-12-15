import { betterAuth } from "better-auth";

export const auth = betterAuth({
  // The chat uses GitHub as its only sign-in method. Email/password is not
  // exposed in the UI, so leave it disabled to reduce the auth surface.
  emailAndPassword: { enabled: false },
  account: {
    // Do not silently link a different provider to an existing account by
    // matching email addresses.
    accountLinking: { enabled: false },
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },
});
