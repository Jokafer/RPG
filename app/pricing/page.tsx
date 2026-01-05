"use client";

import { CheckCircle2, Crown } from "lucide-react";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/SectionHeader";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ToastProvider";

const freeFeatures = [
  "До 10 навыков",
  "Базовые задачи",
  "История действий",
  "Экспорт/импорт JSON"
];

const proFeatures = [
  "Безлимитные навыки",
  "Стрики и сортировка рангов",
  "Лутбоксы и награды",
  "Кастомизация цветов",
  "Расширенная аналитика"
];

export default function PricingPage() {
  const { proEnabled, togglePro } = useStore();
  const { pushToast } = useToast();

  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader
          title="Тарифы"
          subtitle="Сравните Free и PRO и включите демо PRO"
        />
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Free</h3>
            <span className="text-xs text-muted">Текущий план</span>
          </div>
          <div className="space-y-2">
            {freeFeatures.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-success" />
                {feature}
              </div>
            ))}
          </div>
        </Card>
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-accent" />
              <h3 className="text-lg font-semibold">PRO</h3>
            </div>
            <span className="text-xs text-muted">Демо режим</span>
          </div>
          <div className="space-y-2">
            {proFeatures.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-success" />
                {feature}
              </div>
            ))}
          </div>
          <Button
            variant="primary"
            onClick={() => {
              togglePro(!proEnabled);
              pushToast(proEnabled ? "PRO отключен" : "PRO включен", "success");
            }}
          >
            {proEnabled ? "Отключить PRO" : "Включить PRO"}
          </Button>
        </Card>
      </div>
    </div>
  );
}
