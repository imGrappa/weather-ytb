import {
  Droplets,
  Wind,
  Sunset,
  Sunrise,
  CloudRain,
  CloudSnow,
} from "lucide-react";
import type { WeatherForecastDay } from "@/lib/weather-api";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

interface DailyDetailProps {
  day: WeatherForecastDay;
}

export function DailyDetail({ day }: DailyDetailProps) {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 shadow-xs border border-gray-100 dark:border-zinc-800">
      <h3 className="text-lg font-semibold mb-6 flex items-center justify-between">
        <span>Günün Detayları</span>
        <span className="text-sm font-normal text-gray-500 dark:text-gray-400 capitalize">
          {format(new Date(day.date), "d MMMM EEEE", { locale: tr })}
        </span>
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl">
                <Sunrise className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Gündoğumu
                </p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {day.astro.sunrise}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-xl">
                <Sunset className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Günbatımı
                </p>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {day.astro.sunset}
                </p>
              </div>
            </div>
          </div>

          <div className="h-px bg-gray-100 dark:bg-zinc-800" />

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500">
                <CloudRain className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Yağmur</p>
                <p className="font-medium">%{day.day.daily_chance_of_rain}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500">
                <CloudSnow className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Kar</p>
                <p className="font-medium">%{day.day.daily_chance_of_snow}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-800/50">
            <div className="flex items-center gap-2 mb-2 text-gray-500 dark:text-gray-400">
              <Wind className="w-4 h-4" />
              <span className="text-xs font-medium">Maks. Rüzgar</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {day.day.maxwind_kph}{" "}
              <span className="text-xs font-normal">km/s</span>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-800/50">
            <div className="flex items-center gap-2 mb-2 text-gray-500 dark:text-gray-400">
              <Droplets className="w-4 h-4" />
              <span className="text-xs font-medium">Ort. Nem</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              %{day.day.avghumidity}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-800/50">
            <div className="flex items-center gap-2 mb-2 text-gray-500 dark:text-gray-400">
              <CloudRain className="w-4 h-4" />
              <span className="text-xs font-medium">Toplam Yağış</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {day.day.totalprecip_mm}{" "}
              <span className="text-xs font-normal">mm</span>
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-800/50">
            <div className="flex items-center gap-2 mb-2 text-gray-500 dark:text-gray-400">
              <span className="text-xs font-medium">UV İndeksi</span>
            </div>
            <p className="text-xl font-bold text-gray-900 dark:text-white">
              {day.day.uv}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
