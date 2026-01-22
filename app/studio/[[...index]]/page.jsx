"use client";

import { NextStudio } from "next-sanity/studio";

// CHANGE THIS LINE: Add one more "../"
import sanityConfig from "@/sanity.config";

export default function StudioPage() {
  return <NextStudio config={sanityConfig} />;
}
