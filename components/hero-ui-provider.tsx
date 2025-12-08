"use client"

import type React from "react"

import { HeroUIProvider as HeroProvider } from "@heroui/react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { useRouter } from "next/navigation"

export function HeroUIProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  return (
    <HeroProvider navigate={router.push}>
      <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
        {children}
      </NextThemesProvider>
    </HeroProvider>
  )
}
