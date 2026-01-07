"use client";

import * as React from "react";
import {
  getForecast,
  type ForecastResponse,
  type WeatherForecastDay,
} from "@/lib/weather-api";
import { SearchBox } from "@/components/search-box";
import { WeatherCard, type DisplayWeather } from "@/components/weather-card";
import { ForecastList } from "@/components/forecast-list";
import { DailyDetail } from "@/components/daily-detail";
import { HourlyForecast } from "@/components/hourly-forecast";
import { ThemeToggle } from "@/components/theme-toggle";
import { Loader2 } from "lucide-react";

const DEFAULT_CITY = "İstanbul";

export default function Home() {
  const [city, setCity] = React.useState(DEFAULT_CITY);
  const [data, setData] = React.useState<ForecastResponse | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [selectedDate, setSelectedDate] = React.useState<string | null>(null);
  const [selectedTime, setSelectedTime] = React.useState<string | null>(null);

  const fetchData = React.useCallback(async (query: string) => {
    setIsLoading(true);
    const res = await getForecast(query);
    if (res) {
      setData(res);
      if (res.forecast.forecastday.length > 0) {
        setSelectedDate(res.forecast.forecastday[0].date);
      }
      setSelectedTime(null); // Reset time on new city fetch
    }
    setIsLoading(false);
  }, []);

  // Initial fetch
  React.useEffect(() => {
    fetchData(DEFAULT_CITY);
  }, [fetchData]);

  const handleCitySelect = (newCity: string) => {
    setCity(newCity);
    fetchData(newCity);
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setSelectedTime(null); // Reset time when day changes
  };

  // Determine what to display in WeatherCard
  const getDisplayData = (): {
    data: DisplayWeather;
    type: "current" | "hourly" | "daily";
  } | null => {
    if (!data) return null;

    // 1. If a specific time is selected, show that
    if (selectedTime) {
      // Find the hour in the selected day (or search all days to be safe)
      const day = data.forecast.forecastday.find(
        (d) => d.date === selectedDate
      );
      const hour = day?.hour.find((h) => h.time === selectedTime);

      if (hour) {
        return {
          type: "hourly",
          data: {
            temp: hour.temp_c,
            condition: hour.condition,
            wind_kph: hour.wind_kph,
            humidity: hour.humidity,
            feelslike_c: hour.feelslike_c,
            date: hour.time,
            isDay: hour.is_day,
          },
        };
      }
    }

    // 2. If Today is selected (and no time), show Current weather logic
    // Actually, checking if selectedDate matches today's date
    const todayDate = data.forecast.forecastday[0].date;
    if (selectedDate === todayDate && !selectedTime) {
      return {
        type: "current",
        data: {
          temp: data.current.temp_c,
          condition: data.current.condition,
          wind_kph: data.current.wind_kph,
          humidity: data.current.humidity,
          feelslike_c: data.current.feelslike_c,
          date: data.current.last_updated,
        },
      };
    }

    // 3. If a future day is selected (and no time), show Day average
    const selectedDay = data.forecast.forecastday.find(
      (d) => d.date === selectedDate
    );
    if (selectedDay) {
      return {
        type: "daily",
        data: {
          temp: selectedDay.day.avgtemp_c,
          condition: selectedDay.day.condition,
          wind_kph: selectedDay.day.maxwind_kph,
          humidity: selectedDay.day.avghumidity,
          // daily average doesn't usually have "feels like", so it will be undefined
          date: selectedDay.date,
        },
      };
    }

    return null;
  };

  const displayInfo = getDisplayData();
  const selectedDayData = data?.forecast.forecastday.find(
    (d) => d.date === selectedDate
  );

  return (
    <main className="min-h-screen p-4 sm:p-8 max-w-5xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight hidden sm:block">
          Hava Durumu
        </h1>
        <div className="w-full sm:flex-1 max-w-md flex items-center gap-4">
          <SearchBox onCitySelect={handleCitySelect} disabled={isLoading} />
          <ThemeToggle />
        </div>
      </div>

      {isLoading && !data ? (
        <div className="h-[60vh] flex flex-col items-center justify-center text-gray-400 gap-4">
          <Loader2 className="w-10 h-10 animate-spin" />
          <p>Hava durumu yükleniyor...</p>
        </div>
      ) : data && displayInfo ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Main Weather Card */}
          <WeatherCard
            data={displayInfo.data}
            type={displayInfo.type}
            location={data.location}
            todayHighLow={
              selectedDayData
                ? {
                    max: selectedDayData.day.maxtemp_c,
                    min: selectedDayData.day.mintemp_c,
                  }
                : undefined
            }
          />

          {/* Forecast List */}
          <div>
            <h3 className="text-lg font-semibold mb-4 ml-1">Haftalık Tahmin</h3>
            <ForecastList
              forecastDays={data.forecast.forecastday}
              selectedDate={selectedDate || ""}
              onSelectDay={handleDateSelect}
            />
          </div>

          {/* Hourly Forecast */}
          {selectedDayData && (
            <HourlyForecast
              day={selectedDayData}
              selectedTime={selectedTime}
              onSelectTime={setSelectedTime}
            />
          )}

          {/* Daily Details */}
          {selectedDayData && <DailyDetail day={selectedDayData} />}
        </div>
      ) : (
        <div className="text-center text-red-500 py-20">
          Bir hata oluştu veya veri bulunamadı. Lütfen tekrar deneyin.
        </div>
      )}
    </main>
  );
}
