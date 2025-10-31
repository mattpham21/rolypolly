"use client";

import { QuestionCard } from "@/components/cards/question-card";
import { ConclusionCard } from "@/components/cards/conclusion-card";

// Mock data for demonstration
const mockCards = [
  {
    id: "1",
    type: "question" as const,
    title: "How would you rate the iPhone 15?",
    description: "Share your honest rating of Apple's latest flagship phone.",
    author: { username: "techreviewer" },
    cardSubtype: "RATING" as const,
    upvoteCount: 142,
    responseCount: 89,
    commentCount: 23,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    hasResponded: true,
  },
  {
    id: "2",
    type: "question" as const,
    title: "What are your top 10 PS5 games of all time?",
    description: "Rank your favorite PlayStation 5 games in order.",
    author: { username: "gamer_pro" },
    cardSubtype: "RANKING" as const,
    upvoteCount: 387,
    responseCount: 234,
    commentCount: 67,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    hasResponded: false,
  },
  {
    id: "3",
    type: "conclusion" as const,
    title: "Most PS5 gamers prefer single-player experiences",
    description: "Based on rankings data, 73% of top-rated games are single-player focused, showing a clear preference for narrative-driven experiences.",
    author: { username: "data_analyst" },
    upvoteCount: 521,
    commentCount: 89,
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    parentCards: [
      { id: "2", title: "Top 10 PS5 games" },
    ],
  },
];

export default function Rollydex() {
  return (
    <div className="container max-w-3xl mx-auto py-6 px-4 space-y-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Rollydex</h1>
        <p className="text-muted-foreground">Your personalized feed of questions and insights</p>
      </div>

      <div className="space-y-4">
        {mockCards.map((card) => {
          if (card.type === "question") {
            return <QuestionCard key={card.id} {...card} />;
          } else {
            return <ConclusionCard key={card.id} {...card} />;
          }
        })}
      </div>
    </div>
  );
}

