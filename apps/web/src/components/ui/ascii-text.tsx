import { cn } from "@/lib/utils"

export interface AsciiTextProps {
  /** The ASCII art text to display */
  text: string
  /** Additional CSS class names */
  className?: string
  /** Accessible label for screen readers */
  ariaLabel?: string
}

export function AsciiText({ text, className, ariaLabel }: AsciiTextProps) {
  return (
    <pre
      className={cn(
        "text-foreground/80 overflow-x-auto font-[monospace] text-[0.4rem] leading-none font-bold select-none sm:text-[0.6rem]",
        className
      )}
      aria-label={ariaLabel}
    >
      {text}
    </pre>
  )
}
