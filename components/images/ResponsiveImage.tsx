import Image, { type ImageProps } from "next/image";
import { cn } from "@/utils/helpers";

export interface ResponsiveImageProps extends Partial<ImageProps> {
  src?: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
}

export function ResponsiveImage({
  src,
  alt,
  fallbackLabel,
  className,
  priority = false,
  ...props
}: ResponsiveImageProps) {
  if (!src) {
    return (
      <div className={cn("grid h-full min-h-48 place-items-center bg-[rgb(28_26_23_/_0.05)] p-6 text-center text-sm uppercase tracking-[0.12em] text-[var(--color-stone)]", className)}>
        {fallbackLabel ?? alt}
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        priority={priority}
        className="object-cover transition duration-700 hover:scale-105"
        {...props}
      />
    </div>
  );
}
