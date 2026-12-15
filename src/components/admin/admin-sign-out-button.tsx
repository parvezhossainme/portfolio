"use client";

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { signOut } from '@/lib/auth-client';

export function AdminSignOutButton() {
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={async () => {
        await signOut();
        router.refresh();
      }}
    >
      Sign out
    </Button>
  );
}
