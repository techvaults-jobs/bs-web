import * as React from "react"
import { cn } from "@/lib/utils"
import { fieldStyles } from "./input"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldStyles, "field-sizing-content min-h-36 resize-y py-3.5 leading-relaxed", className)}
      {...props}
    />
  )
}

export { Textarea }
