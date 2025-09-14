"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { city: "Delhi", aqi: 280, fill: "hsl(var(--destructive))" },
  { city: "Mumbai", aqi: 150, fill: "hsl(var(--primary))" },
  { city: "Kolkata", aqi: 220, fill: "hsl(var(--destructive))" },
  { city: "Chennai", aqi: 110, fill: "hsl(var(--primary))" },
  { city: "Bengaluru", aqi: 90, fill: "hsl(var(--primary))" },
  { city: "Hyderabad", aqi: 130, fill: "hsl(var(--primary))" },
  { city: "Lucknow", aqi: 310, fill: "hsl(var(--destructive))" },
]

const chartConfig = {
  aqi: {
    label: "AQI",
  },
}

export default function ImpactChart() {
  return (
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="city"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
          />
           <YAxis 
            tickLine={false}
            axisLine={false}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Bar dataKey="aqi" radius={8} />
        </BarChart>
      </ChartContainer>
  )
}
