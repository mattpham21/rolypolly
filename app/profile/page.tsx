"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings } from "lucide-react";

export default function Profile() {
  const user = {
    username: "demo_user",
    email: "demo@rolypolly.com",
    memberSince: "October 2024",
    cardsCreated: 12,
    responsesSubmitted: 45,
    conclusionsCreated: 3,
  };

  return (
    <div className="container max-w-4xl mx-auto py-6 px-4">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="text-2xl">
                  {user.username[0].toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-2xl">u/{user.username}</CardTitle>
                <CardDescription>Member since {user.memberSince}</CardDescription>
              </div>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-primary">{user.cardsCreated}</div>
              <div className="text-sm text-muted-foreground">Questions</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-primary">{user.responsesSubmitted}</div>
              <div className="text-sm text-muted-foreground">Responses</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl font-bold text-secondary">{user.conclusionsCreated}</div>
              <div className="text-sm text-muted-foreground">Conclusions</div>
            </div>
          </div>

          <Tabs defaultValue="questions">
            <TabsList className="w-full">
              <TabsTrigger value="questions" className="flex-1">Questions</TabsTrigger>
              <TabsTrigger value="responses" className="flex-1">Responses</TabsTrigger>
              <TabsTrigger value="conclusions" className="flex-1">Conclusions</TabsTrigger>
            </TabsList>
            <TabsContent value="questions" className="mt-4">
              <div className="text-center py-12 text-muted-foreground">
                No questions created yet
              </div>
            </TabsContent>
            <TabsContent value="responses" className="mt-4">
              <div className="text-center py-12 text-muted-foreground">
                No responses yet
              </div>
            </TabsContent>
            <TabsContent value="conclusions" className="mt-4">
              <div className="text-center py-12 text-muted-foreground">
                No conclusions yet
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

