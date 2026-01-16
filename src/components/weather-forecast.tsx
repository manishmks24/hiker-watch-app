"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mountainLocations, weatherData } from "@/lib/mock-data";
import type { LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

interface WeatherDay {
  day: string;
  temp: { high: number; low: number };
  condition: string;
  icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>;
}

export function WeatherForecast() {
  const [location, setLocation] = useState(mountainLocations[0].id);
  const forecast: WeatherDay[] = weatherData[location] || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-3xl font-headline font-bold tracking-tight">Mountain Weather</h2>
          <p className="text-muted-foreground">Select a location to see the 7-day forecast.</p>
        </div>
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger className="w-full sm:w-[240px]">
            <SelectValue placeholder="Select a location" />
          </SelectTrigger>
          <SelectContent>
            {mountainLocations.map((loc) => (
              <SelectItem key={loc.id} value={loc.id}>
                {loc.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {forecast.map((day, index) => (
          <Card 
            key={day.day} 
            className={cn(
              "flex flex-col items-center justify-center p-4 text-center transition-all",
              index === 0 ? "bg-card scale-105 shadow-xl border-primary" : "bg-card/70"
            )}
          >
            <CardHeader className="p-2">
              <CardTitle className={cn("font-semibold", index === 0 ? "text-lg" : "text-base")}>
                {day.day}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-2 flex flex-col items-center gap-2">
              <day.icon className={cn("size-10", index === 0 ? "text-accent" : "text-muted-foreground")} />
              <div className="font-bold text-xl">{day.temp.high}°</div>
              <div className="text-muted-foreground">{day.temp.low}°</div>
              <p className="text-sm text-muted-foreground mt-2">{day.condition}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
