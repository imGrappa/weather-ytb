import * as React from "react";
import { Wind, Droplets, ThermometerSun, Sun, Moon } from "lucide-react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

// Unified interface for display
export interface DisplayWeather {
  temp: number;
  condition: {
    text: string;
    icon: string;
  };
  wind_kph: number;
  humidity: number;
  feelslike_c?: number; // Optional
  date: string; // ISO string or relevant date string
  isDay?: number; // 1 or 0
}

interface WeatherCardProps {
  data: DisplayWeather;
  location: {
    name: string;
    region: string;
    country: string;
    localtime: string;
  };
  todayHighLow?: {
    max: number;
    min: number;
  };
  type: "current" | "hourly" | "daily";
}

export function WeatherCard({
  data,
  location,
  todayHighLow,
  type,
}: WeatherCardProps) {
  const dateObj = new Date(data.date);

  let formattedDate = "";
  if (type === "current") {
    formattedDate = format(new Date(location.localtime), "EEEE, d MMMM HH:mm", {
      locale: tr,
    });
  } else if (type === "hourly") {
    formattedDate = format(dateObj, "EEEE, d MMMM HH:mm", { locale: tr });
  } else {
    formattedDate = format(dateObj, "EEEE, d MMMM", { locale: tr });
  }

  return (
    <div className="w-full bg-linear-to-br from-blue-500 to-blue-700 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-6 text-white shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{location.name}</h2>
          <p className="text-blue-100 dark:text-gray-400 text-sm mt-1">
            {location.region}, {location.country}
          </p>
          <p className="text-blue-200 dark:text-gray-500 text-xs mt-4 uppercase tracking-wider">
            {formattedDate}
          </p>
        </div>
        <div className="bg-white/20 dark:bg-black/20 p-2 rounded-2xl backdrop-blur-sm">
          <img
            src={`https:${data.condition.icon}`}
            alt={data.condition.text}
            className="w-16 h-16 object-contain"
          />
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div>
          <div className="flex items-start">
            <span className="text-7xl font-bold">{Math.round(data.temp)}</span>
            <span className="text-3xl mt-2 font-medium">°</span>
          </div>
          <p className="text-lg font-medium opacity-90">
            {data.condition.text}
          </p>
        </div>

        {todayHighLow && (
          <div className="flex flex-col items-end gap-1">
            <span className="text-xl font-medium flex items-center gap-1">
              <Sun className="w-4 h-4" /> {Math.round(todayHighLow.max)}°
            </span>
            <span className="text-xl font-medium flex items-center gap-1 opacity-70">
              <Moon className="w-4 h-4" /> {Math.round(todayHighLow.min)}°
            </span>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="bg-white/10 dark:bg-white/5 rounded-2xl p-3 flex flex-col items-center justify-center gap-1 backdrop-blur-md">
          <Wind className="w-5 h-5 opacity-70" />
          <span className="text-sm font-semibold">{data.wind_kph} km/s</span>
          <span className="text-[10px] opacity-60 uppercase">Rüzgar</span>
        </div>
        <div className="bg-white/10 dark:bg-white/5 rounded-2xl p-3 flex flex-col items-center justify-center gap-1 backdrop-blur-md">
          <Droplets className="w-5 h-5 opacity-70" />
          <span className="text-sm font-semibold">%{data.humidity}</span>
          <span className="text-[10px] opacity-60 uppercase">Nem</span>
        </div>
        {data.feelslike_c !== undefined ? (
          <div className="bg-white/10 dark:bg-white/5 rounded-2xl p-3 flex flex-col items-center justify-center gap-1 backdrop-blur-md">
            <ThermometerSun className="w-5 h-5 opacity-70" />
            <span className="text-sm font-semibold">
              {Math.round(data.feelslike_c)}°
            </span>
            <span className="text-[10px] opacity-60 uppercase">Hissedilen</span>
          </div>
        ) : (
          <div className="bg-white/10 dark:bg-white/5 rounded-2xl p-3 flex flex-col items-center justify-center gap-1 backdrop-blur-md">
            <ThermometerSun className="w-5 h-5 opacity-70" />
            <span className="text-sm font-semibold">-</span>
            <span className="text-[10px] opacity-60 uppercase">Hissedilen</span>
          </div>
        )}
      </div>
    </div>
  );
}
