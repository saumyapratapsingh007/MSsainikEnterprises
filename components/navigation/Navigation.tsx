"use client";

import { Menu, MessageCircle, Search, ShoppingBag, User, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button, Container, IconButton } from "@/components/ui";
import { brandConfig, navigationConfig } from "@/config";
import { cn } from "@/utils/helpers";

export type NavigationMode = "transparent" | "solid";

export interface NavigationProps {
  mode?: NavigationMode;
  isScrolled?: boolean;
}

export function Navigation({ mode = "solid", isScrolled = false }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isTransparent = mode === "transparent" && !isScrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-[var(--z-header,40)] transition duration-500",
        isTransparent
          ? "bg-transparent text-[var(--color-off-white)]"
          : "border-b border-[rgb(28_26_23_/_0.08)] bg-[rgb(249_245_236_/_0.82)] text-[var(--color-pepper)] backdrop-blur-xl",
      )}
    >
      <Container className="flex h-18 items-center justify-between gap-4">
        <Link href="/" className="font-serif text-2xl leading-none">
          {brandConfig.name}
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium lg:flex" aria-label="Primary">
          {navigationConfig.primary.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-[var(--color-chilli)]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <IconButton label="Search" icon={<Search className="size-4" aria-hidden />} />
          <IconButton label="Cart" icon={<ShoppingBag className="size-4" aria-hidden />} />
          <IconButton label="WhatsApp" icon={<MessageCircle className="size-4" aria-hidden />} />
          <IconButton label="Account" icon={<User className="size-4" aria-hidden />} />
        </div>

        <button
          className="grid size-11 place-items-center rounded-full border border-current/15 lg:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </Container>

      <div
        className={cn(
          "grid overflow-hidden border-t border-[rgb(28_26_23_/_0.08)] bg-[var(--color-off-white)] text-[var(--color-pepper)] transition-[grid-template-rows] duration-500 lg:hidden",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <Container className="grid gap-5 py-6">
            {navigationConfig.primary.map((item) => (
              <Link key={item.href} href={item.href} className="font-serif text-3xl">
                {item.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Button variant="outline" type="button">
                Search
              </Button>
              <Button variant="secondary" type="button">
                Cart
              </Button>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
