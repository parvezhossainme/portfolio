import { prisma } from "./prisma";

export const OWNER_GITHUB_USERNAME = "parvezhossainme";
export const OWNER_EMAIL = "parvezhossainme@gmail.com";

type OwnerCandidate =
  | {
      username?: string | null;
      email?: string | null;
    }
  | null
  | undefined;

/**
 * The admin area is limited to the portfolio owner. The GitHub username is
 * the primary check; the verified owner email is a fallback for accounts
 * created before the username field existed.
 */
export function isOwner(user: OwnerCandidate) {
  if (!user) return false;

  return (
    user.username?.toLowerCase() === OWNER_GITHUB_USERNAME ||
    user.email?.toLowerCase() === OWNER_EMAIL
  );
}

/**
 * Reads the owner flag from the database rather than trusting the session
 * payload, so additional user fields cannot be spoofed by a client.
 */
export async function isOwnerUserId(userId: string | null | undefined) {
  if (!userId) return false;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { username: true, email: true },
  });

  return isOwner(user);
}
