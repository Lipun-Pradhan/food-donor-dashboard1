"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { StatsOverview } from "@/components/stats-overview"
import { DonationsList } from "@/components/donations-list"
import { PostItemDialog } from "@/components/post-item-dialog"
import { BottomNav, type NavTab } from "@/components/bottom-nav"
import { HistoryView } from "@/components/history-view"
import { ProfileView } from "@/components/profile-view"
import { SettingsView } from "@/components/settings-view"
import { DonationsProvider, useDonations } from "@/lib/donations-store"
import { UserProvider, useUser } from "@/lib/user-context"
import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "@/components/theme-provider"
import { Loader2 } from "lucide-react"

function DashboardView() {
  const { donations } = useDonations()
  const { profile } = useUser()
  const claimedTotal = donations.filter((d) => d.status === "claimed").length
  const firstName = profile?.full_name?.split(" ")[0] || "there"

  const hour = new Date().getHours()
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"

  return (
    <>
      <section>
        <h1 className="text-2xl font-bold text-foreground text-balance">
          {`${greeting}, ${firstName}`}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {profile?.role === "social_worker"
            ? `You've helped distribute ${claimedTotal * 4} meals this month.`
            : `You've helped feed ${claimedTotal * 4} people this month.`}
        </p>
      </section>

      <PostItemDialog />
      <StatsOverview />
      <DonationsList />
    </>
  )
}

function AppContent() {
  const [activeTab, setActiveTab] = useState<NavTab>("dashboard")
  const { loading } = useUser()

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <DashboardHeader />

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-6 px-4 pb-24 pt-6">
        {activeTab === "dashboard" && <DashboardView />}
        {activeTab === "history" && <HistoryView />}
        {activeTab === "profile" && <ProfileView />}
        {activeTab === "settings" && <SettingsView />}
      </main>

      <BottomNav active={activeTab} onNavigate={setActiveTab} />
      <Toaster position="top-center" richColors />
    </div>
  )
}

export default function DashboardPage() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <UserProvider>
        <DonationsProvider>
          <AppContent />
        </DonationsProvider>
      </UserProvider>
    </ThemeProvider>
  )
}
