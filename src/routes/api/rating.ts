import { createFileRoute } from "@tanstack/react-router";
import { ratingGet, ratingPost } from "@/lib/zikr/rating-http";

export const Route = createFileRoute("/api/rating")({
  server: {
    handlers: {
      GET: ({ request }) => ratingGet(request),
      POST: ({ request }) => ratingPost(request),
    },
  },
});
