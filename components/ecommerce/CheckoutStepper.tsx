import { cn } from "@/utils/helpers";

export function CheckoutStepper({ steps, activeIndex = 0 }: { steps: string[]; activeIndex?: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-3">
      {steps.map((step, index) => (
        <li key={step} className="flex items-center gap-2 text-sm">
          <span className={cn("grid size-8 place-items-center rounded-full", index <= activeIndex ? "bg-[var(--color-pepper)] text-white" : "bg-[rgb(28_26_23_/_0.08)] text-[var(--color-stone)]")}>
            {index + 1}
          </span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  );
}
