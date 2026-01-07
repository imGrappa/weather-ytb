"use client";

import * as React from "react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import type { WeatherForecastDay } from "@/lib/weather-api";
import { cn } from "@/lib/utils";

interface HourlyForecastProps {
  day: WeatherForecastDay;
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
}

export function HourlyForecast({
  day,
  selectedTime,
  onSelectTime,
}: HourlyForecastProps) {
  // Filter hours to show only remaining hours for today, or all hours for future days
  // Actually, usually users want to see the whole day's progression or starting from now.
  // For simplicity and better UX on future days, let's show all hours.
  // We can scroll to current time if it's today.

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold mb-4 ml-1">Saatlik Tahmin</h3>
      <div className="overflow-x-auto pb-4 pt-10 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
        <div className="flex space-x-3 w-max">
          {day.hour.map((hour) => {
            const isSelected = hour.time === selectedTime;
            const dateObj = new Date(hour.time);
            const timeStr = format(dateObj, "HH:mm");

            return (
              <button
                key={hour.time}
                onClick={() => onSelectTime(hour.time)}
                className={cn(
                  "relative group flex flex-col items-center justify-center p-3 rounded-2xl min-w-[70px] transition-all duration-200 border",
                  isSelected
                    ? "bg-blue-600 dark:bg-blue-600 border-blue-600 text-white shadow-lg scale-105"
                    : "bg-white dark:bg-zinc-900 border-transparent hover:border-gray-200 dark:hover:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800"
                )}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/75 dark:bg-white/90 text-white dark:text-black text-[10px] font-medium px-2 py-1 rounded-md whitespace-nowrap pointer-events-none z-10 shadow-sm backdrop-blur-[2px]">
                  {hour.condition.text}
                </div>
                <span className="text-xs font-medium mb-2 opacity-80">
                  {timeStr}
                </span>
                <img
                  src={`https:${hour.condition.icon}`}
                  alt={hour.condition.text}
                  className="w-8 h-8 object-contain mb-2"
                />
                <span className="text-sm font-bold">
                  {Math.round(hour.temp_c)}°
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
