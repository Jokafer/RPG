"use client";

import { Users } from "lucide-react";
import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { useToast } from "@/components/ToastProvider";

export default function GuildsPage() {
  const { pushToast } = useToast();

  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader title="Гильдии" subtitle="Социальный режим в разработке" />
        <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white/10 p-3">
              <Users className="h-5 w-5" />
            </div>
            <p className="text-sm text-muted">
              Собирайте команду друзей, чтобы выполнять квесты вместе. Скоро!
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => pushToast("Функция будет доступна позже", "info")}
          >
            Создать гильдию
          </Button>
        </div>
      </Card>
    </div>
  );
}
