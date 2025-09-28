import { NextResponse } from "next/server";
import { testServerComponents } from "@/lib/test-queries";

export async function GET() {
  try {
    const result = await testServerComponents();

    return NextResponse.json({
      message: "Server component test completed",
      timestamp: new Date().toISOString(),
      ...result,
    });
  } catch (error) {
    console.error("Test route error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    );
  }
}
