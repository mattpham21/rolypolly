"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, ListOrdered, CheckSquare } from "lucide-react";

export default function Create() {
  const [cardType, setCardType] = useState<"RATING" | "RANKING" | "MULTIPLE_CHOICE">("RATING");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    // TODO: Implement card creation
    console.log({ cardType, title, description });
  };

  return (
    <div className="container max-w-4xl mx-auto py-6 px-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Create a Question</h1>
        <p className="text-muted-foreground">
          Ask a question and collect data-driven insights from the community
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Choose Question Type</CardTitle>
          <CardDescription>Select how you want people to respond</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Tabs value={cardType} onValueChange={(v) => setCardType(v as any)}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="RATING" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Rating
              </TabsTrigger>
              <TabsTrigger value="RANKING" className="gap-2">
                <ListOrdered className="h-4 w-4" />
                Ranking
              </TabsTrigger>
              <TabsTrigger value="MULTIPLE_CHOICE" className="gap-2">
                <CheckSquare className="h-4 w-4" />
                Multiple Choice
              </TabsTrigger>
            </TabsList>

            <TabsContent value="RATING" className="space-y-4 mt-6">
              <div className="text-sm text-muted-foreground">
                Users will rate on a scale (e.g., 1-10). Perfect for reviews and opinions.
              </div>
            </TabsContent>

            <TabsContent value="RANKING" className="space-y-4 mt-6">
              <div className="text-sm text-muted-foreground">
                Users will rank items in order of preference. Great for top 10 lists and comparisons.
              </div>
            </TabsContent>

            <TabsContent value="MULTIPLE_CHOICE" className="space-y-4 mt-6">
              <div className="text-sm text-muted-foreground">
                Users will select from predefined options. Ideal for polls and surveys.
              </div>
            </TabsContent>
          </Tabs>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Question Title</label>
              <Input
                placeholder="e.g., How would you rate the iPhone 15?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Description (Optional)
              </label>
              <Textarea
                placeholder="Add more context or details about your question..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
              />
            </div>

            <Button 
              onClick={handleSubmit} 
              disabled={!title.trim()} 
              className="w-full"
              size="lg"
            >
              Create Question
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

