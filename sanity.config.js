import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./app/sanity/schema";

export default defineConfig({
  name: "default",
  title: "My Philosophy Blog",

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID, // Your ID
  dataset: "production",
  basePath: "/studio",

  plugins: [structureTool()],

  schema: {
    types: schemaTypes,
  },
});
