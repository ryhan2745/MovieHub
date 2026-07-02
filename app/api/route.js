import { NextResponse } from "next/server";
export async function GET() {
  try {
    const res = await fetch("http://localhost:3004/movies");
    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }
    const data = await res.json();
    return NextResponse.json({ movies: data });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      {
        error: "Internal Server Error: " + error.message,
      },
      { status: 500 },
    );
  }
}
