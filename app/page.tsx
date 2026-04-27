"use client"

import { useRef, useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { PCSeatMap, type PC } from "@/components/pc-seat-map"
import { Footer } from "@/components/footer"

const pcs: PC[] = [
  // Floor 1 - VIP Zone (8 seats)
  { id: 1, name: "VIP-1", specs: "RTX 4090 | i9-14900K | 64GB", pricePerHour: 300, row: 0, col: 0, tier: "vip", floor: 1, zone: "vip" },
  { id: 2, name: "VIP-2", specs: "RTX 4090 | i9-14900K | 64GB", pricePerHour: 300, row: 0, col: 1, tier: "vip", floor: 1, zone: "vip" },
  { id: 3, name: "VIP-3", specs: "RTX 4090 | i9-14900K | 64GB", pricePerHour: 300, row: 0, col: 2, tier: "vip", floor: 1, zone: "vip" },
  { id: 4, name: "VIP-4", specs: "RTX 4090 | i9-14900K | 64GB", pricePerHour: 300, row: 0, col: 3, tier: "vip", floor: 1, zone: "vip" },
  { id: 5, name: "VIP-5", specs: "RTX 4090 | i9-14900K | 64GB", pricePerHour: 300, row: 1, col: 0, tier: "vip", floor: 1, zone: "vip" },
  { id: 6, name: "VIP-6", specs: "RTX 4090 | i9-14900K | 64GB", pricePerHour: 300, row: 1, col: 1, tier: "vip", floor: 1, zone: "vip" },
  { id: 7, name: "VIP-7", specs: "RTX 4090 | i9-14900K | 64GB", pricePerHour: 300, row: 1, col: 2, tier: "vip", floor: 1, zone: "vip" },
  { id: 8, name: "VIP-8", specs: "RTX 4090 | i9-14900K | 64GB", pricePerHour: 300, row: 1, col: 3, tier: "vip", floor: 1, zone: "vip" },

  // Floor 2 - Main Hall (16 seats: 8 standard + 8 pro)
  { id: 9, name: "STD-1", specs: "RTX 4060 | i5-13600K | 16GB", pricePerHour: 100, row: 0, col: 0, tier: "standard", floor: 2, zone: "standard" },
  { id: 10, name: "STD-2", specs: "RTX 4060 | i5-13600K | 16GB", pricePerHour: 100, row: 0, col: 1, tier: "standard", floor: 2, zone: "standard" },
  { id: 11, name: "STD-3", specs: "RTX 4060 | i5-13600K | 16GB", pricePerHour: 100, row: 0, col: 2, tier: "standard", floor: 2, zone: "standard" },
  { id: 12, name: "STD-4", specs: "RTX 4060 | i5-13600K | 16GB", pricePerHour: 100, row: 0, col: 3, tier: "standard", floor: 2, zone: "standard" },
  { id: 13, name: "STD-5", specs: "RTX 4060 | i5-13600K | 16GB", pricePerHour: 100, row: 1, col: 0, tier: "standard", floor: 2, zone: "standard" },
  { id: 14, name: "STD-6", specs: "RTX 4060 | i5-13600K | 16GB", pricePerHour: 100, row: 1, col: 1, tier: "standard", floor: 2, zone: "standard" },
  { id: 15, name: "STD-7", specs: "RTX 4060 | i5-13600K | 16GB", pricePerHour: 100, row: 1, col: 2, tier: "standard", floor: 2, zone: "standard" },
  { id: 16, name: "STD-8", specs: "RTX 4060 | i5-13600K | 16GB", pricePerHour: 100, row: 1, col: 3, tier: "standard", floor: 2, zone: "standard" },
  { id: 17, name: "PRO-1", specs: "RTX 4070 | i7-13700K | 32GB", pricePerHour: 150, row: 2, col: 0, tier: "pro", floor: 2, zone: "standard" },
  { id: 18, name: "PRO-2", specs: "RTX 4070 | i7-13700K | 32GB", pricePerHour: 150, row: 2, col: 1, tier: "pro", floor: 2, zone: "standard" },
  { id: 19, name: "PRO-3", specs: "RTX 4070 | i7-13700K | 32GB", pricePerHour: 150, row: 2, col: 2, tier: "pro", floor: 2, zone: "standard" },
  { id: 20, name: "PRO-4", specs: "RTX 4070 | i7-13700K | 32GB", pricePerHour: 150, row: 2, col: 3, tier: "pro", floor: 2, zone: "standard" },
  { id: 21, name: "PRO-5", specs: "RTX 4070 | i7-13700K | 32GB", pricePerHour: 150, row: 3, col: 0, tier: "pro", floor: 2, zone: "standard" },
  { id: 22, name: "PRO-6", specs: "RTX 4070 | i7-13700K | 32GB", pricePerHour: 150, row: 3, col: 1, tier: "pro", floor: 2, zone: "standard" },
  { id: 23, name: "PRO-7", specs: "RTX 4070 | i7-13700K | 32GB", pricePerHour: 150, row: 3, col: 2, tier: "pro", floor: 2, zone: "standard" },
  { id: 24, name: "PRO-8", specs: "RTX 4070 | i7-13700K | 32GB", pricePerHour: 150, row: 3, col: 3, tier: "pro", floor: 2, zone: "standard" },

  // Floor 3 - Bootcamps, Consoles, VIP Lounge (15 seats)
  // Bootcamp zone (5 seats for teams)
  { id: 25, name: "BOOT-1", specs: "RTX 4080 | i9-13900K | 32GB", pricePerHour: 250, row: 0, col: 0, tier: "pro", floor: 3, zone: "bootcamp" },
  { id: 26, name: "BOOT-2", specs: "RTX 4080 | i9-13900K | 32GB", pricePerHour: 250, row: 0, col: 1, tier: "pro", floor: 3, zone: "bootcamp" },
  { id: 27, name: "BOOT-3", specs: "RTX 4080 | i9-13900K | 32GB", pricePerHour: 250, row: 0, col: 2, tier: "pro", floor: 3, zone: "bootcamp" },
  { id: 28, name: "BOOT-4", specs: "RTX 4080 | i9-13900K | 32GB", pricePerHour: 250, row: 0, col: 3, tier: "pro", floor: 3, zone: "bootcamp" },
  { id: 29, name: "BOOT-5", specs: "RTX 4080 | i9-13900K | 32GB", pricePerHour: 250, row: 0, col: 4, tier: "pro", floor: 3, zone: "bootcamp" },
  // Console zone (6 seats)
  { id: 30, name: "PS5-1", specs: "PlayStation 5 | 4K TV", pricePerHour: 150, row: 1, col: 0, tier: "standard", floor: 3, zone: "console" },
  { id: 31, name: "PS5-2", specs: "PlayStation 5 | 4K TV", pricePerHour: 150, row: 1, col: 1, tier: "standard", floor: 3, zone: "console" },
  { id: 32, name: "PS5-3", specs: "PlayStation 5 | 4K TV", pricePerHour: 150, row: 1, col: 2, tier: "standard", floor: 3, zone: "console" },
  { id: 33, name: "XBOX-1", specs: "Xbox Series X | 4K TV", pricePerHour: 150, row: 1, col: 3, tier: "standard", floor: 3, zone: "console" },
  { id: 34, name: "XBOX-2", specs: "Xbox Series X | 4K TV", pricePerHour: 150, row: 1, col: 4, tier: "standard", floor: 3, zone: "console" },
  // VIP Lounge (4 premium spots)
  { id: 35, name: "LOUNGE-1", specs: "RTX 4090 | i9-14900K | 64GB | Кресло", pricePerHour: 400, row: 2, col: 0, tier: "vip", floor: 3, zone: "vip-lounge" },
  { id: 36, name: "LOUNGE-2", specs: "RTX 4090 | i9-14900K | 64GB | Кресло", pricePerHour: 400, row: 2, col: 1, tier: "vip", floor: 3, zone: "vip-lounge" },
  { id: 37, name: "LOUNGE-3", specs: "RTX 4090 | i9-14900K | 64GB | Кресло", pricePerHour: 400, row: 2, col: 2, tier: "vip", floor: 3, zone: "vip-lounge" },
  { id: 38, name: "LOUNGE-4", specs: "RTX 4090 | i9-14900K | 64GB | Кресло", pricePerHour: 400, row: 2, col: 3, tier: "vip", floor: 3, zone: "vip-lounge" },
]

// Simulated booked PCs
const bookedPCs = [3, 7, 10, 15, 18, 22, 26, 31, 35]

export default function BookingPage() {
  const bookingRef = useRef<HTMLDivElement>(null)
  const [selectedPCId, setSelectedPCId] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const selectedPC = pcs.find(pc => pc.id === selectedPCId) || null

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  // Calculate total available
  const totalAvailable = pcs.length - bookedPCs.length

  return (
    <div className="min-h-screen bg-background relative">
      
      {/* Header with available seats indicator */}
      <Header onScrollToBooking={scrollToBooking} availableSeats={totalAvailable} />
      
      {/* Hero */}
      <HeroSection onScrollToBooking={scrollToBooking} />
      
      {/* Features */}
      <FeaturesSection />

      {/* Footer */}
      <Footer />
    </div>
  )
}
