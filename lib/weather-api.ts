export const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY || "";
export const BASE_URL = "http://api.weatherapi.com/v1";

export type WeatherCurrent = {
  last_updated: string;
  temp_c: number;
  condition: {
    text: string;
    icon: string;
    code: number;
  };
  wind_kph: number;
  humidity: number;
  feelslike_c: number;
  uv: number;
};

export type WeatherForecastDay = {
  date: string;
  day: {
    maxtemp_c: number;
    mintemp_c: number;
    avgtemp_c: number;
    maxwind_kph: number;
    totalprecip_mm: number; // rainfall
    avghumidity: number;
    condition: {
      text: string;
      icon: string;
      code: number;
    };
    daily_chance_of_rain: number;
    daily_chance_of_snow: number;
    uv: number;
  };
  astro: {
    sunrise: string;
    sunset: string;
  };
  hour: {
    time: string;
    temp_c: number;
    is_day: number;
    condition: {
      text: string;
      icon: string;
      code: number;
    };
    wind_kph: number;
    wind_degree: number;
    wind_dir: string;
    pressure_mb: number;
    precip_mm: number;
    humidity: number;
    cloud: number;
    feelslike_c: number;
    windchill_c: number;
    heatindex_c: number;
    dewpoint_c: number;
    will_it_rain: number;
    chance_of_rain: number;
    will_it_snow: number;
    chance_of_snow: number;
    vis_km: number;
    uv: number;
  }[];
};

export type ForecastResponse = {
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    tz_id: string;
    localtime: string;
  };
  current: WeatherCurrent;
  forecast: {
    forecastday: WeatherForecastDay[];
  };
};

export type SearchResult = {
  id: number;
  name: string;
  region: string;
  country: string;
  url: string;
};

export async function getForecast(
  city: string,
  days: number = 7
): Promise<ForecastResponse | null> {
  try {
    const res = await fetch(
      `${BASE_URL}/forecast.json?key=${API_KEY}&q=${city}&days=${days}&aqi=no&alerts=no&lang=tr`
    );
    if (!res.ok) {
      console.error("Failed to fetch forecast:", res.statusText);
      return null;
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching forecast:", error);
    return null;
  }
}

export async function searchCity(query: string): Promise<SearchResult[]> {
  try {
    if (query.length < 3) return [];

    const res = await fetch(
      `${BASE_URL}/search.json?key=${API_KEY}&q=${query}`
    );
    if (!res.ok) {
      console.error("Failed to search city:", res.statusText);
      return [];
    }
    return await res.json();
  } catch (error) {
    console.error("Error searching city:", error);
    return [];
  }
}
