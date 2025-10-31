"use client";

import { useState } from "react";
import { Search, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const trendingSearches = [
  "Best PS5 games",
  "iPhone 15 rating",
  "Favorite pizza toppings",
  "Marvel movies ranking",
  "Best productivity apps",
  "Coffee vs Tea",
];

export default function Explorer() {
  const [search, setSearch] = useState("");

  const handleSearch = (query: string) => {
    setSearch(query);
    // TODO: Implement search functionality
    console.log("Searching for:", query);
  };

  return (
    <div className="container max-w-4xl mx-auto py-12 px-4">
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-5xl font-bold mb-8 text-center">
          Explore <span className="text-primary">RolyPolly</span>
        </h1>

        <div className="w-full max-w-2xl mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              type="text"
              placeholder="Search questions, topics, or users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch(search)}
              className="pl-12 pr-4 py-6 text-lg"
            />
          </div>
        </div>

        <div className="w-full max-w-2xl">
          <div className="flex items-center gap-2 mb-4 text-muted-foreground">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm font-medium">Trending Searches</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {trendingSearches.map((query, index) => (
              <Button
                key={index}
                variant="outline"
                onClick={() => handleSearch(query)}
                className="rounded-full"
              >
                {query}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

