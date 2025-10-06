// types/index.ts
export interface TripFormData {
  current_location: string
  pickup_location: string
  dropoff_location: string
  current_cycle_used: number
}

export interface DrivingSegment {
  id: number
  segment_type: "driving" | "rest_break" | "off_duty" | "on_duty"
  start_time: string
  end_time: string
  duration: number
  location: string
  distance_covered: number
  description?: string
}

export interface DailyLog {
  id: number
  log_date: string
  total_miles: number
  vehicle_number: string
  carrier_name: string
  grid_data: GridHour[]
  remarks: string
}

export interface GridHour {
  hour: number
  status: "off_duty" | "sleeper_berth" | "driving" | "on_duty"
  label: string
}

export interface TripPlan {
  id: number
  total_distance: number
  total_duration: number
  estimated_fuel_stops: number
  segments: DrivingSegment[]
  daily_logs: DailyLog[]
}
