import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-soft outline-none select-none focus-visible:ring-4 focus-visible:ring-ring/40 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg[data-icon=arrow]]:transition-transform [&_svg[data-icon=arrow]]:duration-300 hover:[&_svg[data-icon=arrow]]:translate-x-1",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_10px_30px_-12px_rgba(24,31,48,0.55)] hover:bg-ink-800 hover:shadow-[0_16px_36px_-14px_rgba(24,31,48,0.6)]",
        outline:
          "border border-ink/20 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-ivory",
        light: "bg-ivory text-ink hover:bg-gold-soft",
        ghost: "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
        gold: "bg-gold text-ink hover:bg-[#c9a873]",
        link: "h-auto! rounded-none px-0! text-gold-ink underline decoration-current/30 underline-offset-[6px] hover:decoration-current",
      },
      size: {
        default: "h-12 px-6 text-[0.9375rem]",
        sm: "h-10 px-4 text-sm",
        lg: "h-14 px-8 text-base",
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
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
