"use client";

import { Button } from '@/components/ui/button';
import { Github } from 'lucide-react';
import { signIn } from '@/lib/auth-client';


export function BetterAuthSignIn({ callbackURL = '/chat' }: { callbackURL?: string }) {
  return (
    <div className="flex flex-col items-center gap-2 py-6">
      <Button
        onClick={() => signIn.social({ provider: 'github', callbackURL })}
        variant="default"
        size="lg"
        className="gap-2"
      >
        <Github className="h-5 w-5" />
        Sign in with GitHub
      </Button>
      <span className="font-mono text-xs text-muted-foreground">Powered by Better Auth</span>
    </div>
  );
}
