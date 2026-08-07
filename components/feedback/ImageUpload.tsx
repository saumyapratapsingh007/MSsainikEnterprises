import { ImagePlus } from "lucide-react";

export function ImageUpload() {
  return (
    <div className="grid min-h-32 place-items-center rounded-lg border border-dashed border-[rgb(28_26_23_/_0.18)] p-5 text-sm text-[var(--color-stone)]">
      <span className="inline-flex items-center gap-2">
        <ImagePlus className="size-4" aria-hidden />
        Image upload placeholder
      </span>
    </div>
  );
}
