"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { searchCity, type SearchResult } from "@/lib/weather-api";
import { cn } from "@/lib/utils";

interface SearchBoxProps {
  onCitySelect: (city: string) => void;
  disabled?: boolean;
}

export function SearchBox({ onCitySelect, disabled }: SearchBoxProps) {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false); // Whether dropdown is open
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  // Debounce search
  React.useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length >= 3) {
        setIsLoading(true);
        const data = await searchCity(query);
        setResults(data);
        setIsLoading(false);
        setIsOpen(true);
      } else {
        setResults([]);
        setIsOpen(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  // Click outside to close
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city: string) => {
    setQuery("");
    setResults([]);
    setIsOpen(false);
    onCitySelect(city);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md mx-auto z-50">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Şehir veya ilçe ara..."
          disabled={disabled}
          className={cn(
            "w-full h-10 pl-9 pr-4 rounded-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-black/50 backdrop-blur-sm",
            "focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all",
            "text-sm placeholder:text-gray-500 dark:placeholder:text-gray-400"
          )}
        />
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 p-1 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-black shadow-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {results.map((result) => (
            <button
              key={result.id}
              onClick={() => handleSelect(result.name)}
              className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <div className="font-medium">{result.name}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {result.region}, {result.country}
              </div>
            </button>
          ))}
        </div>
      )}

      {isOpen && query.length >= 3 && results.length === 0 && !isLoading && (
        <div className="absolute top-full left-0 right-0 mt-2 p-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-black shadow-lg text-center text-sm text-gray-500">
          Sonuç bulunamadı
        </div>
      )}
    </div>
  );
}
