"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Coffee,
  FileText,
  FolderGit2,
  Github,
  Home,
  Info,
  Keyboard,
  Link2,
  Mail,
  MessageCircle,
  Moon,
  Newspaper,
  NotebookPen,
  Rss,
  Search,
  Share2,
  type LucideIcon,
} from "lucide-react";

import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

export const OPEN_COMMAND_PALETTE_EVENT = "command-palette:open";

type CommandItem = {
  id: string;
  label: string;
  group: "Navigate" | "Tools" | "Actions";
  icon: LucideIcon;
  keywords?: string;
  run: () => void;
};

const toolIcons: Record<string, LucideIcon> = {
  keyboard: Keyboard,
  link: Link2,
  fileText: FileText,
  share: Share2,
  notebook: NotebookPen,
};

export function CommandPalette() {
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const [notice, setNotice] = React.useState("");

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setActive(0);
        setOpen((previous) => !previous);
      }
    };
    const onOpen = () => {
      setActive(0);
      setOpen(true);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen);
    };
  }, []);

  const commands = React.useMemo<CommandItem[]>(() => {
    const go = (href: string) => () => router.push(href);

    const navigation: CommandItem[] = [
      { id: "home", label: "Home", group: "Navigate", icon: Home, run: go("/") },
      { id: "about", label: "About", group: "Navigate", icon: Info, run: go("/#about") },
      { id: "projects", label: "Projects", group: "Navigate", icon: FolderGit2, run: go("/#projects") },
      { id: "posts", label: "Writing", group: "Navigate", icon: Newspaper, run: go("/posts") },
      { id: "resume", label: "Resume", group: "Navigate", icon: FileText, run: go("/resume") },
      { id: "chat", label: "Chat", group: "Navigate", icon: MessageCircle, run: go("/chat") },
      { id: "contact", label: "Contact", group: "Navigate", icon: Mail, run: go("/#contact") },
    ];

    const tools: CommandItem[] = siteConfig.tools.map((tool) => ({
      id: `tool-${tool.label}`,
      label: tool.label,
      group: "Tools",
      icon: toolIcons[tool.icon ?? ""] ?? ArrowRight,
      keywords: tool.description,
      run: () => {
        if (tool.external) {
          window.open(tool.href, "_blank", "noopener,noreferrer");
        } else {
          router.push(tool.href);
        }
      },
    }));

    const actions: CommandItem[] = [
      {
        id: "toggle-theme",
        label: "Toggle theme",
        group: "Actions",
        icon: Moon,
        keywords: "dark light mode",
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        icon: Mail,
        keywords: "contact mail",
        run: () => {
          const email = siteConfig.links.email.replace(/^mailto:/, "");
          if (!navigator.clipboard) {
            setNotice(email);
            return;
          }
          navigator.clipboard
            .writeText(email)
            .then(() => setNotice("Email copied"))
            .catch(() => setNotice(email));
        },
      },
      {
        id: "github",
        label: "Open GitHub profile",
        group: "Actions",
        icon: Github,
        run: () => window.open(siteConfig.links.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "rss",
        label: "Open RSS feed",
        group: "Actions",
        icon: Rss,
        run: () => window.open("/rss.xml", "_blank", "noopener,noreferrer"),
      },
      {
        id: "tip",
        label: "Buy me a coffee",
        group: "Actions",
        icon: Coffee,
        run: () => window.open(siteConfig.links.tips, "_blank", "noopener,noreferrer"),
      },
    ];

    return [...navigation, ...tools, ...actions];
  }, [router, setTheme, resolvedTheme]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.keywords ?? ""}`.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    filtered.forEach((item) => {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    });
    return Array.from(map.entries());
  }, [filtered]);

  const run = React.useCallback((item: CommandItem) => {
    setOpen(false);
    setQuery("");
    setNotice("");
    window.setTimeout(() => item.run(), 10);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((previous) => (filtered.length ? (previous + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((previous) =>
        filtered.length ? (previous - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const item = filtered[active];
      if (item) run(item);
    }
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed top-[15%] left-1/2 z-[121] w-[92vw] max-w-lg -translate-x-1/2 overflow-hidden border border-border bg-surface text-foreground shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
          <DialogPrimitive.Title className="sr-only">Command palette</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Search pages, tools and actions
          </DialogPrimitive.Description>

          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="font-mono text-sm text-signal">&gt;</span>
            <input
              autoFocus
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={onKeyDown}
              placeholder="Search pages, tools, actions…"
              aria-label="Search commands"
              className="w-full bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-dim"
            />
            <Search className="size-4 shrink-0 text-dim" />
          </div>

          <div className="max-h-[52vh] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="px-3 py-8 text-center font-mono text-sm text-muted-foreground">
                No matching commands.
              </p>
            ) : (
              grouped.map(([group, items]) => (
                <div key={group} className="mb-1">
                  <p className="px-3 py-1.5 font-mono text-[0.58rem] tracking-[0.18em] text-dim uppercase">
                    <span className="text-signal" aria-hidden>
                      {'//'}
                    </span>{' '}
                    {group}
                  </p>
                  {items.map((item) => {
                    const index = filtered.indexOf(item);
                    const Icon = item.icon;
                    const isActive = index === active;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActive(index)}
                        onClick={() => run(item)}
                        className={cn(
                          "flex w-full items-center gap-3 px-3 py-2 text-left font-mono text-sm transition-colors",
                          isActive
                            ? "bg-signal text-signal-foreground"
                            : "text-soft hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <Icon
                          className={cn(
                            "size-4 shrink-0",
                            isActive ? "text-signal-foreground" : "text-dim"
                          )}
                        />
                        <span className="flex-1 truncate">{item.label}</span>
                        {isActive ? <ArrowRight className="size-3.5 shrink-0" /> : null}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[0.58rem] tracking-[0.1em] text-muted-foreground uppercase">
            <span>{notice || "↑↓ navigate · ↵ select · esc close"}</span>
            <span className="flex items-center gap-1">
              <kbd className="border border-border px-1">⌘</kbd>
              <kbd className="border border-border px-1">K</kbd>
            </span>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
