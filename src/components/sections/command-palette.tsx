"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Coffee,
  FileText,
  Github,
  Home,
  Info,
  Keyboard,
  Link2,
  MessageCircle,
  Moon,
  Newspaper,
  NotebookPen,
  Search,
  Share2,
  FolderGit2,
  Mail,
  Rss,
  PenTool,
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
  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpen = () => setOpen(true);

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
      { id: "about", label: "About", group: "Navigate", icon: Info, run: go("/about") },
      { id: "projects", label: "Projects", group: "Navigate", icon: FolderGit2, run: go("/projects") },
      { id: "posts", label: "Posts", group: "Navigate", icon: Newspaper, run: go("/posts") },
      { id: "resume", label: "Resume", group: "Navigate", icon: FileText, run: go("/resume") },
      { id: "chat", label: "Chat", group: "Navigate", icon: MessageCircle, run: go("/chat") },
      { id: "contact", label: "Contact", group: "Navigate", icon: Mail, run: go("/contact") },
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
          navigator.clipboard?.writeText(
            siteConfig.links.email.replace(/^mailto:/, "")
          );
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
      {
        id: "avro",
        label: "Open Avro Pad",
        group: "Actions",
        icon: PenTool,
        run: go("/avro-pad"),
      },
    ];

    return [...navigation, ...tools, ...actions];
  }, [router, setTheme, resolvedTheme]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.keywords ?? ""}`.toLowerCase().includes(q)
    );
  }, [commands, query]);

  React.useEffect(() => {
    setActive(0);
  }, [query, open]);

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
    // Defer so the dialog close animation isn't interrupted.
    window.setTimeout(() => item.run(), 10);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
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
        <DialogPrimitive.Overlay className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="cyber-chamfer cyber-edge [--chamfer-edge:color-mix(in_oklab,var(--neon)_35%,transparent)] cyber-glow-sm fixed top-[15%] left-1/2 z-[121] w-[92vw] max-w-lg -translate-x-1/2 overflow-hidden border-0 bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
          aria-label="Command palette"
        >
          <DialogPrimitive.Title className="sr-only">Command palette</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            Search pages, tools and actions
          </DialogPrimitive.Description>

          <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
            <span className="font-mono text-sm text-primary">&gt;</span>
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Search pages, tools, actions…"
              className="w-full bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <Search className="size-4 shrink-0 text-muted-foreground" />
          </div>

          <div ref={listRef} className="max-h-[52vh] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="px-3 py-8 text-center font-mono text-sm text-muted-foreground">
                No matching commands.
              </p>
            ) : (
              grouped.map(([group, items]) => (
                <div key={group} className="mb-1">
                  <p className="px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.3em] text-muted-foreground uppercase">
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
                          "flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-sm transition-colors",
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-accent"
                        )}
                      >
                        <Icon className="size-4 shrink-0" />
                        <span className="flex-1 truncate">{item.label}</span>
                        {isActive && <ArrowRight className="size-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          <div className="flex items-center justify-between border-t border-border/60 px-4 py-2 font-mono text-[0.6rem] tracking-wider text-muted-foreground uppercase">
            <span>↑↓ navigate · ↵ select · esc close</span>
            <span className="flex items-center gap-1">
              <kbd className="rounded-sm border border-border px-1">⌘</kbd>
              <kbd className="rounded-sm border border-border px-1">K</kbd>
            </span>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
