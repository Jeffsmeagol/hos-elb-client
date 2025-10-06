// components/TripSchedule.tsx
"use client"

import React from "react"
import { DrivingSegment } from "@/types"
import { Card } from "./ui/card"

interface TripScheduleProps {
  segments: DrivingSegment[]
}

export function TripSchedule({ segments }: TripScheduleProps) {
  const getSegmentIcon = (type: string) => {
    switch (type) {
      case "driving":
        return "🚗"
      case "rest_break":
        return "☕"
      case "off_duty":
        return "🛌"
      case "on_duty":
        return "📦"
      default:
        return "📍"
    }
  }

  const getSegmentColor = (type: string) => {
    switch (type) {
      case "driving":
        return "border-red-200 bg-red-50 dark:bg-red-800"
      case "rest_break":
        return "border-blue-200 bg-blue-50 dark:bg-blue-800"
      case "off_duty":
        return "border-gray-200 bg-gray-50 dark:bg-gray-800"
      case "on_duty":
        return "border-yellow-200 bg-yellow-50 dark:bg-yellow-800"
      default:
        return "border-gray-200 bg-gray-50 dark:bg-gray-800"
    }
  }

  return (
    <Card className="rounded-lg shadow-lg p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">Trip Schedule</h3>
      <div className="space-y-4">
        {segments.map((segment, index) => (
          <div
            key={index}
            className={`flex items-start p-4 rounded-lg border-2 ${getSegmentColor(
              segment.segment_type
            )}`}
          >
            <div className="text-2xl mr-4">
              {getSegmentIcon(segment.segment_type)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-blue-600 capitalize">
                  {segment.segment_type.replace("_", " ")}
                </h4>
                <span className="text-sm font-medium">
                  {segment.duration} hours
                </span>
              </div>
              <p className="mt-1">{segment.location}</p>
              {segment.description && (
                <p className="text-sm mt-1">
                  {segment.description}
                </p>
              )}
              {segment.distance_covered > 0 && (
                <p className="text-sm mt-1">
                  Distance: {segment.distance_covered.toFixed(1)} miles
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
