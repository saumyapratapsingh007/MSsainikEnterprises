import type { HTMLAttributes } from "react";
import { cn } from "@/utils/helpers";

export function SceneWrapper({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("relative min-h-screen overflow-hidden", className)} {...props} />;
}

export function CameraSection({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn("relative min-h-screen perspective-distant", className)} {...props} />;
}

export function ScrollSection({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn("relative min-h-[120vh]", className)} {...props} />;
}

export function ParticleContainer({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn("pointer-events-none absolute inset-0", className)} {...props} />;
}

export function TransitionWrapper({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("relative overflow-hidden", className)} {...props} />;
}

export function FloatingObject({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("absolute will-change-transform", className)} {...props} />;
}

export function AnimatedBackground({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn("absolute inset-0 -z-10", className)} {...props} />;
}

export function RevealSection({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn("relative overflow-hidden py-24", className)} {...props} />;
}
