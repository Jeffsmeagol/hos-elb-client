// components/TripMap.tsx
"use client"

import React from "react"
import { GoogleMap, LoadScript, Marker, Polyline } from "@react-google-maps/api"
import { DrivingSegment } from "@/types"

interface TripMapProps {
  segments: DrivingSegment[]
  currentLocation: string
  pickupLocation: string
  dropoffLocation: string
}

const mapContainerStyle = {
  width: "100%",
  height: "400px",
}

const center = {
  lat: 39.8283,
  lng: -98.5795,
}

export function TripMap({
  segments,
  currentLocation,
  pickupLocation,
  dropoffLocation,
}: TripMapProps) {
  // Mock coordinates - in real app, geocode addresses
  const path = [
    { lat: 40.7128, lng: -74.006 }, // NYC
    { lat: 39.9526, lng: -75.1652 }, // Philadelphia
    { lat: 39.2904, lng: -76.6122 }, // Baltimore
    { lat: 38.9072, lng: -77.0369 }, // DC
  ]

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case "current":
        return "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
      case "pickup":
        return "http://maps.google.com/mapfiles/ms/icons/green-dot.png"
      case "dropoff":
        return "http://maps.google.com/mapfiles/ms/icons/red-dot.png"
      default:
        return "http://maps.google.com/mapfiles/ms/icons/yellow-dot.png"
    }
  }

  return (
    <div className="rounded-lg shadow-lg p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">Trip Route</h3>
      <LoadScript
        googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}
      >
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={4}
        >
          {/* Route Polyline */}
          <Polyline
            path={path}
            options={{
              strokeColor: "#2563eb",
              strokeOpacity: 0.8,
              strokeWeight: 4,
            }}
          />

          {/* Markers */}
          <Marker
            position={path[0]}
            icon={getMarkerIcon("current")}
            title={`Current: ${currentLocation}`}
          />
          <Marker
            position={path[1]}
            icon={getMarkerIcon("pickup")}
            title={`Pickup: ${pickupLocation}`}
          />
          <Marker
            position={path[3]}
            icon={getMarkerIcon("dropoff")}
            title={`Dropoff: ${dropoffLocation}`}
          />

          {/* Rest stops and fuel stops */}
          {segments
            .filter(
              (seg) =>
                seg.segment_type === "rest_break" ||
                seg.segment_type === "on_duty"
            )
            .map((segment, index) => (
              <Marker
                key={index}
                position={{
                  lat: path[1].lat + index * 0.1,
                  lng: path[1].lng + index * 0.1,
                }}
                icon="http://maps.google.com/mapfiles/ms/icons/orange-dot.png"
                title={`${
                  segment.segment_type === "rest_break"
                    ? "Rest Stop"
                    : "Fuel Stop"
                }: ${segment.location}`}
              />
            ))}
        </GoogleMap>
      </LoadScript>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-4 text-sm">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-blue-500 rounded-full mr-2" />
          <span>Current Location</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-500 rounded-full mr-2" />
          <span>Pickup Location</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-red-500 rounded-full mr-2" />
          <span>Dropoff Location</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-orange-500 rounded-full mr-2" />
          <span>Rest/Fuel Stop</span>
        </div>
      </div>
    </div>
  )
}
