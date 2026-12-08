import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-soft outline-none select-none focus-visible:ring-4 focus-visible:ring-ring/40 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 [&_svg[data-icon=arrow]]:transition-transform [&_svg[data-icon=arrow]]:duration-300 hover:[&_svg[data-icon=arrow]]:translate-x-1",
  {
    variants: {
      variant: {
        /* Template primary: deep teal pill */
        default: "bg-teal text-white hover:bg-teal-deep",
        dark: "bg-ink text-white hover:bg-ink-800",
        outline: "border border-current/60 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white",
        light: "bg-white text-ink hover:bg-gold-soft",
        ghost: "border border-white/70 text-white hover:border-white hover:bg-white hover:text-ink",
        gold: "bg-gold text-ink hover:bg-[#c9a873]",
        link: "h-auto! rounded-none px-0! text-current underline-offset-[6px] hover:underline",
      },
      size: {
        default: "h-[3.3rem] px-8 text-[0.875rem]",
        sm: "h-11 px-5 text-[0.875rem]",
        lg: "h-14 px-9 text-[0.9375rem]",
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
