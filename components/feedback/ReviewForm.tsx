import { TextArea, TextInput } from "@/components/forms";
import { Button } from "@/components/ui";

export function ReviewForm() {
  return (
    <form className="grid gap-4">
      <TextInput id="review-name" label="Name" />
      <TextArea id="review-message" label="Review" />
      <Button type="button">Submit Review</Button>
    </form>
  );
}
