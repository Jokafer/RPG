"use client";

import { useState } from "react";
import { Gift, Lock, Plus } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { Modal } from "@/components/Modal";
import { EmptyState } from "@/components/EmptyState";
import { useToast } from "@/components/ToastProvider";
import { useStore } from "@/lib/store";

export default function RewardsPage() {
  const { proEnabled, lootbox, openLootbox, rewards, addReward, removeReward, redeemReward } =
    useStore();
  const { pushToast } = useToast();
  const [rewardModal, setRewardModal] = useState(false);

  const handleLootbox = () => {
    const result = openLootbox();
    pushToast(result.message, result.ok ? "success" : "info");
  };

  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader
          title="Награды"
          subtitle="Лутбоксы, награды и прогресс валюты"
        />
      </Card>

      <div className={proEnabled ? "" : "relative"}>
        <div className={proEnabled ? "space-y-6" : "space-y-6 blur-sm pointer-events-none"}>
          <Card className="space-y-4">
            <SectionHeader
              title="Лутбоксы"
              subtitle="До 3 открытий в день"
              action={
                <Button variant="primary" size="sm" onClick={handleLootbox}>
                  <Gift className="h-4 w-4" /> Открыть
                </Button>
              }
            />
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="accent">Открыто сегодня: {lootbox.opensToday}/3</Badge>
              <Badge tone="success">Монеты: {lootbox.coins}</Badge>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {lootbox.inventory.length ? (
                lootbox.inventory.map((item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
                  >
                    {item}
                  </div>
                ))
              ) : (
                <EmptyState title="Инвентарь пуст" subtitle="Откройте лутбокс" />
              )}
            </div>
          </Card>

          <Card className="space-y-4">
            <SectionHeader
              title="Магазин наград"
              subtitle="Создавайте награды и обменивайте на монеты"
              action={
                <Button variant="primary" size="sm" onClick={() => setRewardModal(true)}>
                  <Plus className="h-4 w-4" /> Добавить
                </Button>
              }
            />
            {rewards.length ? (
              <div className="space-y-3">
                {rewards.map((reward) => (
                  <div
                    key={reward.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium">{reward.title}</p>
                      <p className="text-xs text-muted">Стоимость: {reward.cost} монет</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          const result = redeemReward(reward.id);
                          pushToast(result.message, result.ok ? "success" : "info");
                        }}
                      >
                        Получить
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => removeReward(reward.id)}>
                        Удалить
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState title="Пока нет наград" subtitle="Создайте свою награду" />
            )}
          </Card>
        </div>

        {!proEnabled ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-3xl border border-white/10 bg-card p-8 text-center shadow-soft">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <Lock className="h-6 w-6 text-muted" />
              </div>
              <h3 className="text-lg font-semibold">Награды доступны с PRO-подпиской</h3>
              <p className="mt-2 text-sm text-muted">
                Откройте доступ к лутбоксам, наградам и кастомизации.
              </p>
              <Link href="/pricing">
                <Button className="mt-4" variant="primary">
                  Перейти к подписке
                </Button>
              </Link>
            </div>
          </div>
        ) : null}
      </div>

      <Modal open={rewardModal} onClose={() => setRewardModal(false)} title="Новая награда">
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const title = String(data.get("title") || "").trim();
            const cost = Number(data.get("cost") || 0);
            if (!title || cost <= 0) return;
            addReward(title, cost);
            pushToast("Награда добавлена", "success");
            setRewardModal(false);
            event.currentTarget.reset();
          }}
        >
          <div className="space-y-2">
            <label className="text-xs text-muted">Название</label>
            <input
              name="title"
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Стоимость (монеты)</label>
            <input
              name="cost"
              type="number"
              min={1}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setRewardModal(false)}>
              Отмена
            </Button>
            <Button type="submit" variant="primary">
              Сохранить
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
