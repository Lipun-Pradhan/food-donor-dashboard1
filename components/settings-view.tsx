"use client"

import { useState } from "react"
import { Bell, Shield, MapPin, LogOut, UserCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { useUser } from "@/lib/user-context"

export function SettingsView() {
  const { user, profile, signOut } = useUser()
  const [pushNotifications, setPushNotifications] = useState(true)
  const [emailUpdates, setEmailUpdates] = useState(false)
  const [locationSharing, setLocationSharing] = useState(true)
  const [signingOut, setSigningOut] = useState(false)

  const roleLabel =
    profile?.role === "donor"
      ? "Food Donor"
      : profile?.role === "social_worker"
        ? "Social Worker"
        : "Unknown"

  async function handleSignOut() {
    setSigningOut(true)
    await signOut()
  }

  return (
    <section className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your preferences and account settings.
        </p>
      </div>

      {/* Account Info */}
      <div className="flex flex-col gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <UserCircle className="h-4 w-4 text-muted-foreground" />
          Account
        </h2>
        <div className="flex flex-col gap-1 rounded-xl border bg-card">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm text-muted-foreground">Name</span>
            <span className="text-sm font-medium text-foreground">{profile?.full_name || "Not set"}</span>
          </div>
          <div className="h-px bg-border" />
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm text-muted-foreground">Email</span>
            <span className="text-sm font-medium text-foreground">{user?.email}</span>
          </div>
          <div className="h-px bg-border" />
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-sm text-muted-foreground">Role</span>
            <Badge variant="secondary">{roleLabel}</Badge>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="flex flex-col gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Bell className="h-4 w-4 text-muted-foreground" />
          Notifications
        </h2>
        <div className="flex flex-col gap-1 rounded-xl border bg-card">
          <div className="flex items-center justify-between px-4 py-3">
            <Label htmlFor="push" className="cursor-pointer text-sm text-foreground">
              Push Notifications
            </Label>
            <Switch
              id="push"
              checked={pushNotifications}
              onCheckedChange={(checked) => {
                setPushNotifications(checked)
                toast.success(checked ? "Push notifications enabled" : "Push notifications disabled")
              }}
            />
          </div>
          <div className="h-px bg-border" />
          <div className="flex items-center justify-between px-4 py-3">
            <Label htmlFor="email-updates" className="cursor-pointer text-sm text-foreground">
              Email Updates
            </Label>
            <Switch
              id="email-updates"
              checked={emailUpdates}
              onCheckedChange={(checked) => {
                setEmailUpdates(checked)
                toast.success(checked ? "Email updates enabled" : "Email updates disabled")
              }}
            />
          </div>
        </div>
      </div>

      {/* Privacy */}
      <div className="flex flex-col gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Shield className="h-4 w-4 text-muted-foreground" />
          Privacy
        </h2>
        <div className="flex flex-col gap-1 rounded-xl border bg-card">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <Label htmlFor="location" className="cursor-pointer text-sm text-foreground">
                Share Pickup Location
              </Label>
            </div>
            <Switch
              id="location"
              checked={locationSharing}
              onCheckedChange={(checked) => {
                setLocationSharing(checked)
                toast.success(checked ? "Location sharing enabled" : "Location sharing disabled")
              }}
            />
          </div>
        </div>
      </div>

      {/* Sign Out */}
      <div className="flex flex-col gap-3">
        <Button
          variant="outline"
          className="justify-start gap-2 bg-transparent text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={handleSignOut}
          disabled={signingOut}
        >
          <LogOut className="h-4 w-4" />
          {signingOut ? "Signing out..." : "Sign Out"}
        </Button>
      </div>

      {/* Version */}
      <p className="text-center text-xs text-muted-foreground">
        FoodShare v1.0.0
      </p>
    </section>
  )
}
