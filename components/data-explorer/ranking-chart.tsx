"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface RankingChartProps {
  data: Array<{
    item: string;
    score: number;
    mentions: number;
  }>;
  topN?: number;
}

export function RankingChart({ data, topN = 10 }: RankingChartProps) {
  // Sort by score and take top N
  const topItems = [...data]
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top {topN} Rankings</CardTitle>
        <CardDescription>
          Based on aggregated rankings from all responses
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={topItems} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="item" type="category" width={150} />
            <Tooltip />
            <Bar dataKey="score" fill="hsl(var(--secondary))" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 space-y-2">
          {topItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="font-medium">
                {index + 1}. {item.item}
              </span>
              <span className="text-muted-foreground">
                {item.mentions} mentions
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

