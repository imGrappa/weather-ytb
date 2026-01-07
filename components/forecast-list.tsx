"use client";

import * as React from "react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import type { WeatherForecastDay } from "@/lib/weather-api";
import { cn } from "@/lib/utils";

interface ForecastListProps {
  forecastDays: WeatherForecastDay[];
  selectedDate: string;
  onSelectDay: (date: string) => void;
}

export function ForecastList({
  forecastDays,
  selectedDate,
  onSelectDay,
}: ForecastListProps) {
  return (
    <div className="w-full overflow-x-auto pb-4 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
      <div className="flex space-x-3 w-max sm:w-full sm:grid sm:grid-cols-7 sm:space-x-0 sm:gap-2">
        {forecastDays.map((day, index) => {
          const isSelected = day.date === selectedDate;
          const dateObj = new Date(day.date);
          const dayName =
            index === 0 ? "Bugün" : format(dateObj, "EEE", { locale: tr });

          return (
            <button
              key={day.date}
              onClick={() => onSelectDay(day.date)}
              className={cn(
                "flex flex-col items-center justify-center p-3 sm:py-4 rounded-2xl min-w-[70px] sm:w-full transition-all duration-200 border",
                isSelected
                  ? "bg-blue-600 dark:bg-blue-600 border-blue-600 text-white shadow-lg scale-105 sm:scale-100"
                  : "bg-white dark:bg-zinc-900 border-transparent hover:border-gray-200 dark:hover:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-800"
              )}
            >
              <span className="text-xs font-medium mb-2 uppercase opacity-80">
                {dayName}
              </span>
              <img
                src={`https:${day.day.condition.icon}`}
                alt={day.day.condition.text}
                className="w-8 h-8 object-contain mb-2"
              />
              <span className="text-sm font-bold">
                {Math.round(day.day.avgtemp_c)}°
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
