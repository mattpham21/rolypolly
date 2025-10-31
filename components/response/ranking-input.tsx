"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

interface RankingInputProps {
  maxItems?: number;
  ordered?: boolean;
  onSubmit: (items: string[]) => void;
  disabled?: boolean;
}

export function RankingInput({ 
  maxItems = 10, 
  ordered = true, 
  onSubmit, 
  disabled 
}: RankingInputProps) {
  const [items, setItems] = useState<string[]>(Array(maxItems).fill(""));

  const handleChange = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    setItems(newItems);
  };

  const handleRemove = (index: number) => {
    const newItems = [...items];
    newItems[index] = "";
    setItems(newItems);
  };

  const handleSubmit = () => {
    const filledItems = items.filter(item => item.trim() !== "");
    if (filledItems.length > 0) {
      onSubmit(filledItems);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            {ordered && (
              <span className="text-sm font-medium text-muted-foreground w-6">
                {index + 1}.
              </span>
            )}
            <Input
              placeholder={ordered ? `${index + 1}. Your answer...` : "Your answer..."}
              value={item}
              onChange={(e) => handleChange(index, e.target.value)}
              disabled={disabled}
              className="flex-1"
            />
            {item && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleRemove(index)}
                disabled={disabled}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        ))}
      </div>
      
      <Button 
        onClick={handleSubmit} 
        disabled={disabled || items.every(item => item.trim() === "")} 
        className="w-full"
      >
        Submit Rankings
      </Button>
    </div>
  );
}

