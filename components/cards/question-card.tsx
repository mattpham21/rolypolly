"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowBigUp, MessageSquare, Share2 } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface QuestionCardProps {
  id: string;
  title: string;
  description?: string;
  author: {
    username: string;
  };
  cardSubtype: "RATING" | "RANKING" | "MULTIPLE_CHOICE";
  upvoteCount: number;
  responseCount: number;
  commentCount: number;
  createdAt: Date;
  hasResponded?: boolean;
}

export function QuestionCard({
  id,
  title,
  description,
  author,
  cardSubtype,
  upvoteCount,
  responseCount,
  commentCount,
  createdAt,
  hasResponded = false,
}: QuestionCardProps) {
  const cardTypeLabel = {
    RATING: "Rating",
    RANKING: "Ranking",
    MULTIPLE_CHOICE: "Multiple Choice",
  }[cardSubtype];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex gap-3 flex-1">
            <Avatar className="h-10 w-10">
              <AvatarFallback>{author.username[0].toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">u/{author.username}</span>
                <span>•</span>
                <span>{formatDate(createdAt)}</span>
                <span>•</span>
                <span className="text-primary text-xs font-medium">{cardTypeLabel}</span>
              </div>
              <CardTitle className="mt-2 text-xl">{title}</CardTitle>
              {description && (
                <CardDescription className="mt-1">{description}</CardDescription>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center gap-4 text-sm">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowBigUp className="h-5 w-5" />
            <span>{upvoteCount}</span>
          </Button>
          
          <Button variant="ghost" size="sm" className="gap-2">
            <MessageSquare className="h-5 w-5" />
            <span>{commentCount} comments</span>
          </Button>
          
          <div className="text-muted-foreground">
            {responseCount} responses
          </div>
          
          {hasResponded && (
            <span className="text-xs text-primary font-medium">✓ Responded</span>
          )}
          
          <Button variant="ghost" size="sm" className="gap-2 ml-auto">
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

