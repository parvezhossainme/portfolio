import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-28 w-full rounded-none border border-border bg-transparent px-3.5 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "hover:border-foreground/40 focus-visible:border-foreground",
        "aria-invalid:border-foreground aria-invalid:border-dashed",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
