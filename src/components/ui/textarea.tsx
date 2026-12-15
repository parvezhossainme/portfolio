import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-28 w-full rounded-none border border-border bg-surface px-3.5 py-3 font-mono text-base text-foreground transition-colors placeholder:text-dim disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "hover:border-soft focus-visible:border-signal",
        "aria-invalid:border-signal aria-invalid:border-dashed",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
