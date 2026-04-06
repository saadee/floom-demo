import { NextRequest, NextResponse } from "next/server";
import { runFloomPipeline } from "@/lib/floom";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { pipelineId, prompt } = body as {
      pipelineId?: string;
      prompt?: string;
    };

    if (!pipelineId || typeof pipelineId !== "string") {
      return NextResponse.json(
        { error: "pipelineId is required" },
        { status: 400 }
      );
    }

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "prompt is required" },
        { status: 400 }
      );
    }

    if (prompt.length > 2000) {
      return NextResponse.json(
        { error: "prompt must be 2000 characters or less" },
        { status: 400 }
      );
    }

    const result = await runFloomPipeline(pipelineId, prompt);
    return NextResponse.json(result);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Internal server error";

    // Surface missing env var as a clear setup error
    if (message.includes("FLOOM_API_URL") || message.includes("FLOOM_API_KEY")) {
      return NextResponse.json(
        {
          success: false,
          error: {
            detail:
              "Floom is not configured yet. Add FLOOM_API_URL and FLOOM_API_KEY to your environment variables.",
          },
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { success: false, error: { detail: message } },
      { status: 500 }
    );
  }
}
