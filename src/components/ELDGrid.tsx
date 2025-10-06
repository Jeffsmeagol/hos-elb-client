// components/ELDGrid.tsx
"use client"

import React from "react"
import { DailyLog } from "@/types"
import { Card } from "./ui/card"

interface ELDGridProps {
  dailyLog: DailyLog
}

export function ELDGrid({ dailyLog }: ELDGridProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "off_duty":
        return "bg-gray-200"
      case "sleeper_berth":
        return "bg-blue-200"
      case "driving":
        return "bg-red-300"
      case "on_duty":
        return "bg-yellow-300"
      default:
        return "bg-gray-100"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "off_duty":
        return "Off Duty"
      case "sleeper_berth":
        return "Sleeper"
      case "driving":
        return "Driving"
      case "on_duty":
        return "On Duty"
      default:
        return status
    }
  }

  return (
    <Card className="rounded-lg shadow-lg p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-gray-800">
          ELD Log - {new Date(dailyLog.log_date).toLocaleDateString()}
        </h3>
        <div className="text-sm text-gray-600">
          Total Miles: <span className="font-bold">{dailyLog.total_miles}</span>
        </div>
      </div>

      {/* Graph Grid */}
      <div className="mb-6">
        <div className="grid grid-cols-25 gap-1 mb-2">
          {Array.from({ length: 24 }, (_, i) => (
            <div
              key={i}
              className="text-center text-xs text-gray-600 font-medium"
            >
              {i === 0 ? "12A" : i === 12 ? "12P" : i > 12 ? i - 12 : i}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-25 gap-1 h-8">
          {dailyLog.grid_data.map((hour) => (
            <div
              key={hour.hour}
              className={`${getStatusColor(
                hour.status
              )} rounded border border-gray-300 flex items-center justify-center`}
              title={`${hour.label} - ${getStatusLabel(hour.status)}`}
            />
          ))}
        </div>
      </div>

      {/* Status Legend */}
      <div className="flex flex-wrap gap-4 mb-4">
        {["off_duty", "sleeper_berth", "driving", "on_duty"].map((status) => (
          <div key={status} className="flex items-center">
            <div
              className={`w-4 h-4 ${getStatusColor(
                status
              )} rounded mr-2 border border-gray-300`}
            />
            <span className="text-sm text-gray-700">
              {getStatusLabel(status)}
            </span>
          </div>
        ))}
      </div>

      {/* Remarks */}
      <div className="border-t pt-4">
        <h4 className="font-semibold text-gray-700 mb-2">Remarks:</h4>
        <p className="text-sm text-gray-600">{dailyLog.remarks}</p>
      </div>

      {/* Carrier Info */}
      <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
        <div>
          <span className="font-semibold">Carrier:</span>{" "}
          {dailyLog.carrier_name}
        </div>
        <div>
          <span className="font-semibold">Vehicle:</span>{" "}
          {dailyLog.vehicle_number}
        </div>
      </div>
    </Card>
  )
}
