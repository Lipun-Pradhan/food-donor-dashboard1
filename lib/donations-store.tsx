"use client"

import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type DonationStatus = "active" | "claimed" | "pending"

export interface DonationItem {
  id: string
  name: string
  category: string
  quantity: string
  location: string
  postedAt: string
  expiresIn: string
  status: DonationStatus
  notes?: string
  claimedBy?: string
  claimedAt?: string
}

export interface Notification {
  id: string
  message: string
  time: string
  read: boolean
}

interface DonationsContextType {
  donations: DonationItem[]
  notifications: Notification[]
  unreadCount: number
  addDonation: (item: Omit<DonationItem, "id" | "postedAt" | "status">) => void
  updateStatus: (id: string, status: DonationStatus) => void
  deleteDonation: (id: string) => void
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
}

const INITIAL_DONATIONS: DonationItem[] = [
  {
    id: "1",
    name: "Fresh Salad Mix",
    category: "produce",
    quantity: "8 bags, 12 oz each",
    location: "Downtown Kitchen",
    postedAt: "2 hours ago",
    expiresIn: "Expires in 1 day",
    status: "active",
  },
  {
    id: "2",
    name: "Sourdough Loaves",
    category: "bakery",
    quantity: "15 loaves",
    location: "Main St. Bakery",
    postedAt: "5 hours ago",
    expiresIn: "Expires in 2 days",
    status: "claimed",
    claimedBy: "Hope Shelter",
    claimedAt: "3 hours ago",
  },
  {
    id: "3",
    name: "Yogurt Cups",
    category: "dairy",
    quantity: "24 cups, assorted flavors",
    location: "Elm St. Cafe",
    postedAt: "1 day ago",
    expiresIn: "Expires tomorrow",
    status: "pending",
    claimedBy: "City Food Bank",
    claimedAt: "6 hours ago",
  },
  {
    id: "4",
    name: "Vegetable Soup",
    category: "prepared",
    quantity: "10 quarts",
    location: "Community Center",
    postedAt: "3 hours ago",
    expiresIn: "Expires in 3 days",
    status: "active",
  },
  {
    id: "5",
    name: "Canned Beans",
    category: "canned",
    quantity: "2 cases (48 cans)",
    location: "Harbor Pantry",
    postedAt: "6 hours ago",
    expiresIn: "Expires in 6 months",
    status: "claimed",
    claimedBy: "Sunrise Mission",
    claimedAt: "2 hours ago",
  },
  {
    id: "6",
    name: "Orange Juice",
    category: "beverages",
    quantity: "12 cartons, 1L each",
    location: "Riverside Deli",
    postedAt: "1 hour ago",
    expiresIn: "Expires in 5 days",
    status: "active",
  },
]

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: "n1", message: "Hope Shelter claimed your Sourdough Loaves", time: "3 hours ago", read: false },
  { id: "n2", message: "City Food Bank claimed your Yogurt Cups", time: "6 hours ago", read: false },
  { id: "n3", message: "Sunrise Mission claimed your Canned Beans", time: "2 hours ago", read: false },
]

const DonationsContext = createContext<DonationsContextType | null>(null)

export function DonationsProvider({ children }: { children: ReactNode }) {
  const [donations, setDonations] = useState<DonationItem[]>(INITIAL_DONATIONS)
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS)

  const addDonation = useCallback((item: Omit<DonationItem, "id" | "postedAt" | "status">) => {
    const newItem: DonationItem = {
      ...item,
      id: `d-${Date.now()}`,
      postedAt: "Just now",
      status: "active",
    }
    setDonations((prev) => [newItem, ...prev])
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        message: `You posted "${item.name}" for donation`,
        time: "Just now",
        read: false,
      },
      ...prev,
    ])
  }, [])

  const updateStatus = useCallback((id: string, status: DonationStatus) => {
    setDonations((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d
        const updated = { ...d, status }
        if (status === "claimed") {
          updated.claimedBy = "Community Shelter"
          updated.claimedAt = "Just now"
        }
        if (status === "pending") {
          updated.claimedBy = updated.claimedBy || "Community Shelter"
          updated.claimedAt = updated.claimedAt || "Just now"
        }
        return updated
      })
    )
    const donation = donations.find((d) => d.id === id)
    if (donation) {
      const labels: Record<DonationStatus, string> = {
        active: "reactivated",
        claimed: "marked as claimed",
        pending: "marked as pending pickup",
      }
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          message: `"${donation.name}" ${labels[status]}`,
          time: "Just now",
          read: false,
        },
        ...prev,
      ])
    }
  }, [donations])

  const deleteDonation = useCallback((id: string) => {
    const donation = donations.find((d) => d.id === id)
    setDonations((prev) => prev.filter((d) => d.id !== id))
    if (donation) {
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          message: `"${donation.name}" was removed`,
          time: "Just now",
          read: false,
        },
        ...prev,
      ])
    }
  }, [donations])

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <DonationsContext.Provider
      value={{
        donations,
        notifications,
        unreadCount,
        addDonation,
        updateStatus,
        deleteDonation,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </DonationsContext.Provider>
  )
}

export function useDonations() {
  const ctx = useContext(DonationsContext)
  if (!ctx) throw new Error("useDonations must be used within DonationsProvider")
  return ctx
}
