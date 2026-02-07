"use client"

import { MapPin, CalendarDays, Award, TrendingUp } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useDonations } from "@/lib/donations-store"
import { useUser } from "@/lib/user-context"

export function ProfileView() {
  const { donations } = useDonations()
  const { user, profile } = useUser()

  const totalDonations = donations.length
  const claimedCount = donations.filter((d) => d.status === "claimed").length
  const impactScore = Math.min(100, Math.round((claimedCount / Math.max(totalDonations, 1)) * 100))

  const initials = profile?.full_name
    ? profile.full_name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?"

  const roleLabel =
    profile?.role === "donor"
      ? "Food Donor"
      : profile?.role === "social_worker"
        ? "Social Worker"
        : "User"

  const joinDate = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })
    : "Recently"

  return (
    <section className="flex flex-col gap-6">
      {/* Profile Header */}
      <div className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-6 text-center">
        <Avatar className="h-20 w-20 border-2 border-primary/20">
          <AvatarFallback className="bg-accent text-accent-foreground text-2xl font-bold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-xl font-bold text-foreground">{profile?.full_name || "User"}</h1>
          <Badge variant="secondary" className="mt-1">
            {roleLabel}
          </Badge>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {user?.email?.split("@")[1] || "FoodShare"}
          </span>
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3 w-3" />
            {`Joined ${joinDate}`}
          </span>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-bold text-foreground">Your Impact</h2>

        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1 rounded-xl border bg-card p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <TrendingUp className="h-4 w-4 text-primary" />
            </div>
            <span className="mt-1 text-2xl font-bold text-foreground">{totalDonations}</span>
            <span className="text-xs text-muted-foreground">Total Donations</span>
          </div>
          <div className="flex flex-col gap-1 rounded-xl border bg-card p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
              <Award className="h-4 w-4 text-accent-foreground" />
            </div>
            <span className="mt-1 text-2xl font-bold text-foreground">{claimedCount}</span>
            <span className="text-xs text-muted-foreground">Successfully Claimed</span>
          </div>
        </div>

        {/* Impact Progress */}
        <div className="rounded-xl border bg-card p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Claim Rate</span>
            <span className="text-sm font-bold text-primary">{impactScore}%</span>
          </div>
          <Progress value={impactScore} className="h-2" />
          <p className="mt-2 text-xs text-muted-foreground">
            {impactScore >= 75
              ? "Outstanding! Your donations are making a real difference."
              : impactScore >= 50
                ? "Great work! Keep posting to help more people."
                : "Post more items to increase your community impact."}
          </p>
        </div>
      </div>

      {/* Achievements */}
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-bold text-foreground">Achievements</h2>
        <div className="flex flex-col gap-2">
          {[
            {
              title: "First Donation",
              desc: "Posted your first food item",
              earned: totalDonations >= 1,
            },
            {
              title: "Community Helper",
              desc: "Had 3+ items claimed",
              earned: claimedCount >= 3,
            },
            {
              title: "Super Donor",
              desc: "Posted 10+ donations",
              earned: totalDonations >= 10,
            },
          ].map((badge) => (
            <div
              key={badge.title}
              className={`flex items-center gap-3 rounded-xl border p-3 transition-colors ${
                badge.earned ? "bg-card" : "bg-muted/30 opacity-50"
              }`}
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  badge.earned ? "bg-primary/10" : "bg-muted"
                }`}
              >
                <Award
                  className={`h-5 w-5 ${
                    badge.earned ? "text-primary" : "text-muted-foreground"
                  }`}
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{badge.title}</p>
                <p className="text-xs text-muted-foreground">{badge.desc}</p>
              </div>
              {badge.earned && (
                <span className="ml-auto text-xs font-medium text-primary">Earned</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
