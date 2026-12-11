import { NextResponse } from "next/server";
import { campuses } from "@/lib/campuses";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({
    campuses,
    meta: {
      count: campuses.length,
      note: "Campus records establish the official campus taxonomy only. Map coordinates and place coverage have not yet been verified.",
    },
  });
}
