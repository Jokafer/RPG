"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Crown, Send, Menu } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/Button";
import { useStore } from "@/lib/store";

const tabs = [
  { href: "/", label: "Главная" },
  { href: "/rewards", label: "Награды" },
  { href: "/pricing", label: "Поддержать" }
];

export const Topbar = () => {
  const pathname = usePathname();
  const proEnabled = useStore((state) => state.proEnabled);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-panel/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-accentSoft px-3 py-1 text-xs text-accent">Главная</span>
          <Button variant="primary" size="sm">
            <Crown className="h-4 w-4" />
            Я хочу больше — подписка PRO
          </Button>
        </div>
        <Link
          href="/summary"
          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10"
        >
          Сводка задач →
        </Link>
        <div className="flex items-center gap-2">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "rounded-full px-3 py-1 text-sm text-muted transition hover:text-white",
                pathname === tab.href && "bg-white/10 text-white"
              )}
            >
              {tab.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 text-muted">
            <Send className="h-4 w-4" />
            <Menu className="h-4 w-4" />
          </div>
          <span
            className={cn(
              "rounded-full border border-white/10 px-2 py-1 text-xs",
              proEnabled ? "text-success" : "text-muted"
            )}
          >
            {proEnabled ? "PRO" : "FREE"}
          </span>
        </div>
      </div>
    </header>
  );
};
