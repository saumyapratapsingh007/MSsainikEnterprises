import type { Review } from "@/types";
import { Card } from "@/components/ui";
import { StarRating } from "./StarRating";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <Card className="p-5">
      <StarRating value={review.rating} />
      {review.comment ? <p className="mt-3 text-sm text-[var(--color-stone)]">{review.comment}</p> : null}
    </Card>
  );
}
