"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface RatingInputProps {
  min?: number;
  max?: number;
  onSubmit: (value: number) => void;
  disabled?: boolean;
}

export function RatingInput({ min = 1, max = 10, onSubmit, disabled }: RatingInputProps) {
  const [value, setValue] = useState<number>(Math.floor((min + max) / 2));

  const handleSubmit = () => {
    if (value >= min && value <= max) {
      onSubmit(value);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">{min}</span>
        <div className="flex-1">
          <Input
            type="range"
            min={min}
            max={max}
            value={value}
            onChange={(e) => setValue(parseInt(e.target.value))}
            disabled={disabled}
            className="w-full"
          />
        </div>
        <span className="text-sm text-muted-foreground">{max}</span>
      </div>
      
      <div className="flex items-center justify-center">
        <div className="text-4xl font-bold text-primary">{value}</div>
      </div>
      
      <Button onClick={handleSubmit} disabled={disabled} className="w-full">
        Submit Rating
      </Button>
    </div>
  );
}

