"use client"
import { useTheme } from "next-themes"
import { Button } from "./ui/button"
import { LucideMoon, LucideSun } from "lucide-react"

export default function Navbar() {
  const { setTheme, resolvedTheme } = useTheme()
  const isDark = () => resolvedTheme === "dark"

  return (
    <div className="flex justify-between">
      <div> {/* placeholder */} </div>
      <div>
        <Button
          onClick={() => setTheme(isDark() ? "light" : "dark")}
          variant="ghost"
          size="icon-lg"
        >
          <LucideSun className="hidden size-6 dark:block" />
          <LucideMoon className="block size-6 dark:hidden" />
        </Button>
      </div>
    </div>
  )
}
