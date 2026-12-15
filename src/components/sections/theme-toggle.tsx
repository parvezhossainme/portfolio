"use client";

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  variant?: 'default' | 'ghost' | 'outline';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  className?: string;
  showLabel?: boolean;
}

const emptySubscribe = () => () => {};

export function ThemeToggle({
  variant = 'ghost',
  size = 'icon',
  className,
  showLabel = false
}: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = resolvedTheme === 'dark';

  if (!mounted) {
    return (
      <Button
        variant={variant}
        size={size}
        className={cn('text-muted-foreground', className)}
        disabled
        aria-label="Toggle theme"
      >
        <Sun className="size-4" />
        {showLabel && <span>Theme</span>}
      </Button>
    );
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn('text-muted-foreground hover:text-foreground', className)}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
      {showLabel && <span>{isDark ? 'Dark' : 'Light'}</span>}
    </Button>
  );
}
