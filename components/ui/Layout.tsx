import type { HTMLAttributes } from "react";
import { cn } from "@/utils/helpers";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[var(--container-width,90rem)] px-5 md:px-8", className)}
      {...props}
    />
  );
}

export function SectionWrapper({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn("py-16 md:py-24 lg:py-32", className)} {...props} />;
}

export function Grid({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid gap-5 md:grid-cols-2 lg:grid-cols-3", className)} {...props} />;
}

export function Stack({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-4", className)} {...props} />;
}

export function Divider({ className, ...props }: HTMLAttributes<HTMLHRElement>) {
  return <hr className={cn("border-[rgb(28_26_23_/_0.12)]", className)} {...props} />;
}
