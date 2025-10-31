"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowBigUp, MessageSquare, Share2, LinkIcon } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface ConclusionCardProps {
  id: string;
  title: string;
  description?: string;
  author: {
    username: string;
  };
  upvoteCount: number;
  commentCount: number;
  createdAt: Date;
  parentCards: Array<{
    id: string;
    title: string;
  }>;
}

export function ConclusionCard({
  id,
  title,
  description,
  author,
  upvoteCount,
  commentCount,
  createdAt,
  parentCards,
}: ConclusionCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow border-l-4 border-l-secondary">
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
                <span className="text-secondary text-xs font-medium">Conclusion</span>
              </div>
              <CardTitle className="mt-2 text-xl">{title}</CardTitle>
              {description && (
                <CardDescription className="mt-1">{description}</CardDescription>
              )}
              
              {parentCards.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {parentCards.map((parent) => (
                    <Button
                      key={parent.id}
                      variant="outline"
                      size="sm"
                      className="gap-1 text-xs"
                    >
                      <LinkIcon className="h-3 w-3" />
                      {parent.title}
                    </Button>
                  ))}
                </div>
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
          
          <Button variant="ghost" size="sm" className="gap-2 ml-auto">
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

