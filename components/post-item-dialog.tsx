"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useDonations } from "@/lib/donations-store"
import { toast } from "sonner"

const EXPIRY_OPTIONS = [
  { value: "Expires in 1 day", label: "1 day" },
  { value: "Expires in 2 days", label: "2 days" },
  { value: "Expires in 3 days", label: "3 days" },
  { value: "Expires in 5 days", label: "5 days" },
  { value: "Expires in 1 week", label: "1 week" },
  { value: "Expires in 2 weeks", label: "2 weeks" },
  { value: "Expires in 1 month", label: "1 month" },
  { value: "Expires in 6 months", label: "6 months" },
]

export function PostItemDialog() {
  const { addDonation } = useDonations()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [category, setCategory] = useState("")
  const [quantity, setQuantity] = useState("")
  const [location, setLocation] = useState("")
  const [expiresIn, setExpiresIn] = useState("")
  const [notes, setNotes] = useState("")
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  const resetForm = () => {
    setName("")
    setCategory("")
    setQuantity("")
    setLocation("")
    setExpiresIn("")
    setNotes("")
    setErrors({})
  }

  const validate = () => {
    const newErrors: Record<string, boolean> = {}
    if (!name.trim()) newErrors.name = true
    if (!category) newErrors.category = true
    if (!quantity.trim()) newErrors.quantity = true
    if (!location.trim()) newErrors.location = true
    if (!expiresIn) newErrors.expiresIn = true
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) {
      toast.error("Please fill in all required fields")
      return
    }

    addDonation({
      name: name.trim(),
      category,
      quantity: quantity.trim(),
      location: location.trim(),
      expiresIn,
      notes: notes.trim() || undefined,
    })

    toast.success(`"${name.trim()}" posted for donation!`)
    resetForm()
    setOpen(false)
  }

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen)
    if (!newOpen) resetForm()
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full gap-2 text-base font-semibold shadow-md">
          <Plus className="h-5 w-5" />
          Post New Item
        </Button>
      </DialogTrigger>

      <DialogContent className="mx-auto max-w-[calc(100vw-2rem)] rounded-2xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">Post a Donation</DialogTitle>
          <DialogDescription>
            Share surplus food with your community. Fill in the details below.
          </DialogDescription>
        </DialogHeader>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <Label htmlFor="item-name">
              Item Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="item-name"
              placeholder="e.g. Fresh Salad Mix"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (errors.name) setErrors((prev) => ({ ...prev, name: false }))
              }}
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && (
              <p className="text-xs text-destructive">Item name is required</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="category">
                Category <span className="text-destructive">*</span>
              </Label>
              <Select
                value={category}
                onValueChange={(val) => {
                  setCategory(val)
                  if (errors.category) setErrors((prev) => ({ ...prev, category: false }))
                }}
              >
                <SelectTrigger
                  id="category"
                  className={errors.category ? "border-destructive" : ""}
                >
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="produce">Produce</SelectItem>
                  <SelectItem value="bakery">Bakery</SelectItem>
                  <SelectItem value="dairy">Dairy</SelectItem>
                  <SelectItem value="prepared">Prepared</SelectItem>
                  <SelectItem value="canned">Canned</SelectItem>
                  <SelectItem value="beverages">Beverages</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="text-xs text-destructive">Required</p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="quantity">
                Quantity <span className="text-destructive">*</span>
              </Label>
              <Input
                id="quantity"
                placeholder="e.g. 10 bags"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value)
                  if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: false }))
                }}
                className={errors.quantity ? "border-destructive" : ""}
              />
              {errors.quantity && (
                <p className="text-xs text-destructive">Required</p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="location">
              Pickup Location <span className="text-destructive">*</span>
            </Label>
            <Input
              id="location"
              placeholder="e.g. 123 Main St."
              value={location}
              onChange={(e) => {
                setLocation(e.target.value)
                if (errors.location) setErrors((prev) => ({ ...prev, location: false }))
              }}
              className={errors.location ? "border-destructive" : ""}
            />
            {errors.location && (
              <p className="text-xs text-destructive">Location is required</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="expiry">
              Expires In <span className="text-destructive">*</span>
            </Label>
            <Select
              value={expiresIn}
              onValueChange={(val) => {
                setExpiresIn(val)
                if (errors.expiresIn) setErrors((prev) => ({ ...prev, expiresIn: false }))
              }}
            >
              <SelectTrigger
                id="expiry"
                className={errors.expiresIn ? "border-destructive" : ""}
              >
                <SelectValue placeholder="Select shelf life" />
              </SelectTrigger>
              <SelectContent>
                {EXPIRY_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.expiresIn && (
              <p className="text-xs text-destructive">Required</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              placeholder="Any special instructions for pickup..."
              className="min-h-[80px] resize-none"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <DialogFooter className="flex-col gap-2 pt-2 sm:flex-row">
            <DialogClose asChild>
              <Button type="button" variant="outline" className="w-full bg-transparent sm:w-auto">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" className="w-full sm:w-auto">
              Post Donation
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
