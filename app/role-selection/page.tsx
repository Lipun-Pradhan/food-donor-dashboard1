"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Store, Heart, Loader2, Check } from "lucide-react"
import { cn } from "@/lib/utils"

type Role = "donor" | "social_worker"

interface RoleOption {
  id: Role
  title: string
  description: string
  icon: React.ReactNode
  details: string[]
}

const roleOptions: RoleOption[] = [
  {
    id: "donor",
    title: "Food Donor / Vendor",
    description: "I have surplus food to share",
    icon: <Store className="h-8 w-8" />,
    details: [
      "Post available food items",
      "Track donation status",
      "See who claims your donations",
      "Manage your inventory",
    ],
  },
  {
    id: "social_worker",
    title: "Social Worker",
    description: "I connect food to those in need",
    icon: <Heart className="h-8 w-8" />,
    details: [
      "Browse available donations",
      "Claim food for those in need",
      "Coordinate pickup and delivery",
      "Track distribution history",
    ],
  },
]

export default function RoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  async function handleContinue() {
    if (!selectedRole) return
    setError(null)
    setLoading(true)

    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      setError("You must be logged in to continue.")
      setLoading(false)
      return
    }

    const { error: updateError } = await supabase
      .from("profiles")
      .update({ role: selectedRole })
      .eq("id", user.id)

    if (updateError) {
      setError(updateError.message)
      setLoading(false)
      return
    }

    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-background px-4 py-8">
      <div className="mb-8 flex flex-col items-center gap-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
          <Leaf className="h-6 w-6 text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">How will you use FoodShare?</h1>
        <p className="max-w-xs text-center text-sm text-muted-foreground">
          Choose your role to get a personalized experience. You can change this later in settings.
        </p>
      </div>

      {error && (
        <div className="mb-4 w-full max-w-md rounded-md bg-destructive/10 p-3 text-center text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="flex w-full max-w-md flex-col gap-4">
        {roleOptions.map((option) => (
          <Card
            key={option.id}
            className={cn(
              "relative cursor-pointer transition-all hover:shadow-md",
              selectedRole === option.id
                ? "border-primary ring-2 ring-primary/20"
                : "border-border hover:border-primary/40"
            )}
            onClick={() => setSelectedRole(option.id)}
            role="radio"
            aria-checked={selectedRole === option.id}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                setSelectedRole(option.id)
              }
            }}
          >
            {selectedRole === option.id && (
              <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                <Check className="h-4 w-4 text-primary-foreground" />
              </div>
            )}
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <div
                className={cn(
                  "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl",
                  selectedRole === option.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-accent text-accent-foreground"
                )}
              >
                {option.icon}
              </div>
              <div>
                <CardTitle className="text-lg">{option.title}</CardTitle>
                <CardDescription>{option.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pb-4 pl-[5.5rem]">
              <ul className="flex flex-col gap-1.5">
                {option.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                    {detail}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button
        onClick={handleContinue}
        disabled={!selectedRole || loading}
        className="mt-6 w-full max-w-md"
        size="lg"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Setting up your account...
          </>
        ) : (
          "Continue"
        )}
      </Button>
    </div>
  )
}
