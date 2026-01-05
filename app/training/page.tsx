"use client";

import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";

const timestamps = [
  { time: "00:00", label: "Вступление" },
  { time: "02:15", label: "Настройка навыков" },
  { time: "06:20", label: "Цели и XP" },
  { time: "12:40", label: "Награды и PRO" }
];

export default function TrainingPage() {
  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader title="Обучение" subtitle="Видео-гид по системе RPG-Productivity" />
        <div className="mt-4 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="aspect-video w-full rounded-3xl border border-white/10 bg-black/60" />
          <div className="space-y-3">
            {timestamps.map((item) => (
              <div
                key={item.time}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
              >
                <span className="font-medium">{item.label}</span>
                <span className="text-xs text-muted">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
