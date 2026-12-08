import * as React from "react"
import { cn } from "@/lib/utils"

/** Shared field styling for Input, Textarea and SelectTrigger. */
export const fieldStyles =
  "w-full min-w-0 rounded-xl border border-input bg-white px-4 text-base text-ink shadow-[0_1px_0_rgba(24,31,48,0.03)] transition-[border-color,box-shadow,background-color] duration-200 outline-none placeholder:text-muted/60 hover:border-ink/35 focus-visible:border-ink focus-visible:ring-4 focus-visible:ring-gold/25 disabled:cursor-not-allowed disabled:bg-sand disabled:opacity-70 aria-invalid:border-destructive aria-invalid:bg-[#fdf7f7] aria-invalid:ring-4 aria-invalid:ring-destructive/10 aria-invalid:focus-visible:ring-destructive/20"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(fieldStyles, "h-13 py-3", className)}
      {...props}
    />
  )
}

export { Input }
