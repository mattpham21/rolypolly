import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");
    const type = searchParams.get("type"); // 'question' or 'conclusion'

    const where = type ? { type: type.toUpperCase() as any } : {};

    const cards = await prisma.card.findMany({
      where,
      include: {
        author: {
          select: {
            id: true,
            username: true,
          },
        },
        _count: {
          select: {
            responses: true,
            comments: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: limit,
      skip: offset,
    });

    return NextResponse.json({ cards });
  } catch (error) {
    console.error("Error fetching cards:", error);
    return NextResponse.json(
      { error: "Failed to fetch cards" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      type, 
      title, 
      description, 
      cardSubtype, 
      authorId,
      subredditIds = [],
      hashtags = [],
      settings = {},
    } = body;

    // TODO: Get authorId from session
    if (!authorId) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const card = await prisma.card.create({
      data: {
        type: type.toUpperCase(),
        title,
        description,
        cardSubtype: cardSubtype ? cardSubtype.toUpperCase() : null,
        authorId,
        subredditIds,
        hashtags,
        parentCardIds: [],
        settings,
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    return NextResponse.json({ card }, { status: 201 });
  } catch (error) {
    console.error("Error creating card:", error);
    return NextResponse.json(
      { error: "Failed to create card" },
      { status: 500 }
    );
  }
}

