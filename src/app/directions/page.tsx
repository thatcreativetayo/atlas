import { Suspense } from "react";
import { DirectionsApp } from "@/components/directions/directions-app";

export default function DirectionsPage() {
  return <Suspense fallback={<div className="min-h-dvh bg-canvas" />}><DirectionsApp /></Suspense>;
}
