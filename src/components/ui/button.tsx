import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-none font-mono text-[0.8rem] font-medium uppercase tracking-[0.16em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border border-border bg-transparent text-foreground hover:border-signal hover:bg-signal hover:text-signal-foreground",
        glitch:
          "border border-border bg-transparent text-foreground hover:border-signal hover:bg-signal hover:text-signal-foreground",
        secondary:
          "border border-border bg-transparent text-foreground hover:border-signal hover:bg-signal hover:text-signal-foreground",
        outline:
          "border border-border bg-transparent text-foreground hover:border-signal hover:bg-signal hover:text-signal-foreground",
        ghost:
          "border border-transparent bg-transparent text-soft hover:border-signal hover:bg-signal hover:text-signal-foreground",
        destructive:
          "border border-border bg-transparent text-foreground hover:border-signal hover:bg-signal hover:text-signal-foreground",
        link:
          "border-0 bg-transparent p-0 text-signal underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 gap-1.5 px-3.5 text-[0.72rem]",
        lg: "h-12 px-6",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
