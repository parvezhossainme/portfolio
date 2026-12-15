"use client";

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

const emptySubscribe = () => () => {};

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = resolvedTheme === 'dark';

  if (!mounted) {
    return (
      <button
        type="button"
        className={cn('icon-btn', className)}
        disabled
        aria-label="Toggle theme"
      >
        <Sun className="size-[1.15rem]" aria-hidden />
        {showLabel && <span className="ml-2">Theme</span>}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn('icon-btn', className)}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      {isDark ? <Moon className="size-[1.15rem]" aria-hidden /> : <Sun className="size-[1.15rem]" aria-hidden />}
      {showLabel && <span className="ml-2">{isDark ? 'Dark' : 'Light'}</span>}
    </button>
  );
}
