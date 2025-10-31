import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { userId, responseData, demoSnapshot } = body;

    // TODO: Get userId from session
    if (!userId) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Check if user already responded
    const existingResponse = await prisma.response.findUnique({
      where: {
        cardId_userId: {
          cardId: params.id,
          userId,
        },
      },
    });

    if (existingResponse) {
      // Update existing response
      const response = await prisma.response.update({
        where: { id: existingResponse.id },
        data: {
          responseData,
          demoSnapshot,
        },
      });
      return NextResponse.json({ response });
    }

    // Create new response
    const response = await prisma.response.create({
      data: {
        cardId: params.id,
        userId,
        responseData,
        demoSnapshot,
      },
    });

    return NextResponse.json({ response }, { status: 201 });
  } catch (error) {
    console.error("Error submitting response:", error);
    return NextResponse.json(
      { error: "Failed to submit response" },
      { status: 500 }
    );
  }
}

