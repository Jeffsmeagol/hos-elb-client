// app/page.tsx
"use client"

import React, { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { TripForm } from "@/components/TripForm"
import { TripMap } from "@/components/TripMap"
import { TripSchedule } from "@/components/TripSchedule"
import { ELDGrid } from "@/components/ELDGrid"
import { TripFormData, TripPlan } from "@/types"

export default function HomePage() {
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null)

  const baseUrl = process.env.NEXT_PUBLIC_DJANGO_API_URL
  const planTripMutation = useMutation({
    mutationFn: async (tripData: TripFormData) => {
      const response = await fetch(`${baseUrl}/api/trips/plan_trip/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(tripData),
      })

      if (!response.ok) {
        throw new Error("Failed to plan trip")
      }

      return response.json()
    },
    onSuccess: (data: TripPlan) => {
      console.log("Trip Plan:", data)
      setTripPlan(data)
    },
  })

  const handleTripSubmit = (data: TripFormData) => {
    planTripMutation.mutate(data)
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl space-y-4">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Truck Driver HOS Trip Planner
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Plan your trips while complying with Hours of Service regulations.
            Generate ELD-compliant logs automatically.
          </p>
        </header>

        <TripForm
          onSubmit={handleTripSubmit}
          isLoading={planTripMutation.isPending}
        />

        {planTripMutation.isError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">
              Error planning trip: {planTripMutation.error.message}
            </p>
          </div>
        )}

        {tripPlan && (
          <div className="space-y-6">
            {/* Trip Overview */}
            <div className="rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4">Trip Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {tripPlan.total_distance.toFixed(1)}
                  </div>
                  <div className="text-gray-600">Total Miles</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {tripPlan.total_duration.toFixed(1)}
                  </div>
                  <div className="text-gray-600">Total Hours</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">
                    {tripPlan.estimated_fuel_stops}
                  </div>
                  <div className="text-gray-600">Fuel Stops</div>
                </div>
              </div>
            </div>

            {/* Map */}
            <TripMap
              segments={tripPlan.segments}
              currentLocation={tripPlan.segments[0]?.location || ""}
              pickupLocation={
                tripPlan.segments.find((s) =>
                  s.description?.includes("Loading")
                )?.location || ""
              }
              dropoffLocation={
                tripPlan.segments.find((s) =>
                  s.description?.includes("Unloading")
                )?.location || ""
              }
            />

            {/* Schedule */}
            <TripSchedule segments={tripPlan.segments} />

            {/* ELD Logs */}
            <div>
              <h2 className="text-2xl font-bold mb-6">ELD Logs</h2>
              <div className="space-y-6">
                {tripPlan.daily_logs.map((log, index) => (
                  <ELDGrid key={index} dailyLog={log} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
