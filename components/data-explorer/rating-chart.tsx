"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface RatingChartProps {
  data: Array<{
    rating: number;
    count: number;
  }>;
  min?: number;
  max?: number;
}

export function RatingChart({ data, min = 1, max = 10 }: RatingChartProps) {
  // Fill in missing ratings with 0 count
  const fullData = [];
  for (let i = min; i <= max; i++) {
    const existing = data.find(d => d.rating === i);
    fullData.push({
      rating: i,
      count: existing ? existing.count : 0,
    });
  }

  const totalResponses = fullData.reduce((sum, d) => sum + d.count, 0);
  const average = totalResponses > 0
    ? fullData.reduce((sum, d) => sum + d.rating * d.count, 0) / totalResponses
    : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rating Distribution</CardTitle>
        <CardDescription>
          {totalResponses} total responses • Average: {average.toFixed(1)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={fullData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="rating" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="hsl(var(--primary))" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

