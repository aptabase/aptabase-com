import type { APIRoute } from "astro";
import { mcpMarkdown } from "../lib/markdown";

export const GET: APIRoute = () =>
  new Response(mcpMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
