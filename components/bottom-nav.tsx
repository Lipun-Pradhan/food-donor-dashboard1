"use client"

import { LayoutDashboard, History, Settings, User } from "lucide-react"
import { cn } from "@/lib/utils"

export type NavTab = "dashboard" | "history" | "profile" | "settings"

const NAV_ITEMS: { icon: typeof LayoutDashboard; label: string; id: NavTab }[] = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: History, label: "History", id: "history" },
  { icon: User, label: "Profile", id: "profile" },
  { icon: Settings, label: "Settings", id: "settings" },
]

interface BottomNavProps {
  active: NavTab
  onNavigate: (tab: NavTab) => void
}

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-card/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-lg items-center justify-around py-2">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-xs transition-colors",
              active === item.id
                ? "text-primary font-semibold"
                : "text-muted-foreground hover:text-foreground"
            )}
            aria-current={active === item.id ? "page" : undefined}
          >
            <item.icon
              className={cn(
                "h-5 w-5 transition-transform",
                active === item.id && "text-primary scale-110"
              )}
            />
            <span>{item.label}</span>
            {active === item.id && (
              <span className="h-1 w-1 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}
