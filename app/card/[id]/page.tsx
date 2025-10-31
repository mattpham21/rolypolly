"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ArrowBigUp, MessageSquare, Share2, ChevronDown } from "lucide-react";
import { RatingInput } from "@/components/response/rating-input";
import { RankingInput } from "@/components/response/ranking-input";
import { formatDate } from "@/lib/utils";

// Mock data
const mockCard = {
  id: "1",
  type: "QUESTION" as const,
  cardSubtype: "RATING" as const,
  title: "How would you rate the iPhone 15?",
  description: "Share your honest rating of Apple's latest flagship phone. Consider performance, camera, battery life, and overall value.",
  author: { username: "techreviewer" },
  upvoteCount: 142,
  responseCount: 89,
  commentCount: 23,
  createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  hasResponded: false,
  settings: { min: 1, max: 10 },
};

const mockComments = [
  {
    id: "1",
    author: { username: "commenter1" },
    content: "Great question! I think the camera improvements are really significant this year.",
    upvoteCount: 12,
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    replies: [],
  },
  {
    id: "2",
    author: { username: "commenter2" },
    content: "The battery life is noticeably better than the 14. Solid upgrade.",
    upvoteCount: 8,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    replies: [],
  },
];

export default function CardDetail({ params }: { params: { id: string } }) {
  const [hasResponded, setHasResponded] = useState(mockCard.hasResponded);
  const [showResponse, setShowResponse] = useState(!hasResponded);
  const [newComment, setNewComment] = useState("");

  const handleResponse = (value: any) => {
    console.log("Response submitted:", value);
    setHasResponded(true);
    setShowResponse(false);
  };

  const handleComment = () => {
    console.log("Comment submitted:", newComment);
    setNewComment("");
  };

  return (
    <div className="container max-w-4xl mx-auto py-6 px-4 space-y-4">
      {/* Card Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback>{mockCard.author.username[0].toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span className="font-medium text-foreground">u/{mockCard.author.username}</span>
                <span>•</span>
                <span>{formatDate(mockCard.createdAt)}</span>
                <span>•</span>
                <span className="text-primary text-xs font-medium">Rating</span>
              </div>
              <CardTitle className="text-2xl">{mockCard.title}</CardTitle>
              {mockCard.description && (
                <CardDescription className="mt-2 text-base">
                  {mockCard.description}
                </CardDescription>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 text-sm">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowBigUp className="h-5 w-5" />
              <span>{mockCard.upvoteCount}</span>
            </Button>
            <Button variant="ghost" size="sm" className="gap-2">
              <MessageSquare className="h-5 w-5" />
              <span>{mockCard.commentCount} comments</span>
            </Button>
            <div className="text-muted-foreground">
              {mockCard.responseCount} responses
            </div>
            <Button variant="ghost" size="sm" className="gap-2 ml-auto">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Response Section */}
      <Card>
        <CardHeader
          className="cursor-pointer"
          onClick={() => hasResponded && setShowResponse(!showResponse)}
        >
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              {hasResponded ? "✓ You responded" : "Respond"}
            </CardTitle>
            {hasResponded && (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">Edit</Button>
                <ChevronDown className={`h-4 w-4 transition-transform ${showResponse ? "rotate-180" : ""}`} />
              </div>
            )}
          </div>
        </CardHeader>
        {showResponse && (
          <CardContent>
            {mockCard.cardSubtype === "RATING" && (
              <RatingInput
                min={mockCard.settings.min}
                max={mockCard.settings.max}
                onSubmit={handleResponse}
              />
            )}
            {mockCard.cardSubtype === "RANKING" && (
              <RankingInput
                maxItems={10}
                ordered={true}
                onSubmit={handleResponse}
              />
            )}
          </CardContent>
        )}
      </Card>

      {/* Tabs for Discussion and Data */}
      <Tabs defaultValue="discussion" className="w-full">
        <TabsList className="w-full">
          <TabsTrigger value="discussion" className="flex-1">Discussion</TabsTrigger>
          <TabsTrigger value="data" className="flex-1">Data</TabsTrigger>
        </TabsList>

        <TabsContent value="discussion" className="space-y-4 mt-4">
          {/* Add Comment */}
          <Card>
            <CardContent className="pt-6">
              <Textarea
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows={3}
              />
              <Button
                onClick={handleComment}
                disabled={!newComment.trim()}
                className="mt-2"
              >
                Comment
              </Button>
            </CardContent>
          </Card>

          {/* Comments List */}
          {mockComments.map((comment) => (
            <Card key={comment.id}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">
                      {comment.author.username[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <span className="font-medium text-foreground">
                        u/{comment.author.username}
                      </span>
                      <span>•</span>
                      <span>{formatDate(comment.createdAt)}</span>
                    </div>
                    <p className="text-sm">{comment.content}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Button variant="ghost" size="sm" className="gap-1 h-7 px-2">
                        <ArrowBigUp className="h-4 w-4" />
                        <span className="text-xs">{comment.upvoteCount}</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                        Reply
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="data" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Response Data</CardTitle>
              <CardDescription>
                Aggregated data from {mockCard.responseCount} responses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-muted-foreground">
                Data visualization will be displayed here
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

