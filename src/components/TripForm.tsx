// components/TripForm.tsx
"use client"

import React from "react"
import { useForm, type Resolver } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

import type { TripFormData } from "@/types"
import { ThemeToggle } from "./theme-toggle"

const tripSchema = z.object({
  current_location: z.string().min(1, "Current location is required"),
  pickup_location: z.string().min(1, "Pickup location is required"),
  dropoff_location: z.string().min(1, "Dropoff location is required"),
  current_cycle_used: z.coerce
    .number()
    .min(0, "Must be at least 0")
    .max(70, "Cannot exceed 70 hours"),
})

const resolver = zodResolver(tripSchema) as unknown as Resolver<TripFormData>

interface TripFormProps {
  onSubmit: (data: TripFormData) => void
  isLoading?: boolean
}

export function TripForm({ onSubmit, isLoading = false }: TripFormProps) {
  const form = useForm<TripFormData>({
    resolver,
    defaultValues: {
      current_location: "",
      pickup_location: "",
      dropoff_location: "",
      current_cycle_used: 0,
    },
    mode: "onTouched",
  })

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-2xl font-bold">Plan Your Trip</CardTitle>
          <ThemeToggle />
        </div>
      </CardHeader>

      <Separator />

      <CardContent className="pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="current_location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. New york" {...field} />
                    </FormControl>
                    <FormMessage>
                      {
                        form.formState.errors.current_location?.message as
                          | string
                          | undefined
                      }
                    </FormMessage>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pickup_location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pickup Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. New York" {...field} />
                    </FormControl>
                    <FormMessage>
                      {
                        form.formState.errors.pickup_location?.message as
                          | string
                          | undefined
                      }
                    </FormMessage>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dropoff_location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dropoff Location</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Washington" {...field} />
                    </FormControl>
                    <FormMessage>
                      {
                        form.formState.errors.dropoff_location?.message as
                          | string
                          | undefined
                      }
                    </FormMessage>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="current_cycle_used"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Cycle Used (Hours)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        max={70}
                        step={0.1}
                        placeholder="0–70 hours"
                        // keep input string in DOM but always send a number to RHF
                        value={
                          field.value === undefined || field.value === null
                            ? ""
                            : String(field.value)
                        }
                        onChange={(e) => {
                          const v = e.target.value
                          // if empty -> set to NaN (z.coerce.number will convert "" -> NaN)
                          // we send Number(v) so the field holds a number (matching TripFormData)
                          field.onChange(
                            v === "" ? (NaN as unknown as number) : Number(v)
                          )
                        }}
                        onBlur={field.onBlur}
                      />
                    </FormControl>
                    <FormMessage>
                      {
                        form.formState.errors.current_cycle_used?.message as
                          | string
                          | undefined
                      }
                    </FormMessage>
                  </FormItem>
                )}
              />
            </div>

            <Button
              type="submit"
              variant="secondary"
              size="lg"
              className="w-full mt-4"
              disabled={isLoading}
            >
              {isLoading ? "Planning Trip..." : "Generate Trip Plan"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
