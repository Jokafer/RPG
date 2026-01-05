"use client";

import { Minus, Zap } from "lucide-react";
import { Button } from "@/components/Button";

const amounts = [10, 50, 200, 500];

export const QuickXpButtons = ({
  onAdd,
  onSubtract
}: {
  onAdd: (amount: number) => void;
  onSubtract: () => void;
}) => (
  <div className="flex flex-wrap items-center gap-2">
    {amounts.map((amount) => (
      <Button key={amount} variant="secondary" size="sm" onClick={() => onAdd(amount)}>
        <Zap className="h-3 w-3" /> +{amount}
      </Button>
    ))}
    <Button variant="danger" size="sm" onClick={onSubtract}>
      <Minus className="h-3 w-3" /> -XP
    </Button>
  </div>
);
