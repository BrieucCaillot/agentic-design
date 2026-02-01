"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

export function MainNav() {
  const pathname = usePathname()

  return (
    <div className="mr-4 hidden md:flex">
      <Link
        href="/"
        className="flex items-center font-mono font-medium"
        prefetch
      >
        Agentic Design
      </Link>
      <nav className="flex items-center gap-6 pl-6 text-sm">
        <Link
          href="/docs"
          className={cn(
            "hover:text-foreground transition-colors",
            pathname.startsWith("/docs/getting-started")
              ? "text-foreground font-medium"
              : "text-muted-foreground"
          )}
          prefetch
        >
          Docs
        </Link>
        <Link
          href="/docs/components"
          className={cn(
            "hover:text-foreground transition-colors",
            pathname?.startsWith("/docs/components")
              ? "text-foreground font-medium"
              : "text-muted-foreground"
          )}
          prefetch
        >
          Components
        </Link>
        <Link
          href="/themes"
          className={cn(
            "hover:text-foreground transition-colors",
            pathname?.startsWith("/themes")
              ? "text-foreground font-medium"
              : "text-muted-foreground"
          )}
          prefetch
        >
          Themes
        </Link>
      </nav>
    </div>
  )
}
