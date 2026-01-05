"use client";

import { useRef } from "react";
import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { useToast } from "@/components/ToastProvider";
import { downloadJson } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { AppState } from "@/lib/types";

export default function SettingsPage() {
  const {
    profile,
    updateProfile,
    resetAll,
    setStateFromStorage,
    skills,
    tasks,
    history,
    lootbox,
    bugReports,
    rewards,
    proEnabled
  } = useStore();
  const { pushToast } = useToast();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AppState;
        if (parsed.schemaVersion !== 1) {
          pushToast("Несовместимая версия данных", "info");
          return;
        }
        setStateFromStorage(parsed);
        pushToast("Данные импортированы", "success");
      } catch {
        pushToast("Ошибка чтения файла", "info");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader title="Настройки" subtitle="Профиль, тема и хранение данных" />
      </Card>

      <Card className="space-y-4">
        <SectionHeader title="Профиль" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-xs text-muted">Имя</label>
            <input
              value={profile.displayName}
              onChange={(event) => updateProfile({ displayName: event.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(event) => updateProfile({ email: event.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Время сброса задач</label>
            <input
              type="time"
              value={profile.resetTime}
              onChange={(event) => updateProfile({ resetTime: event.target.value })}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Тема</label>
            <select
              value={profile.theme}
              onChange={(event) => updateProfile({ theme: event.target.value as "dark" | "light" })}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
            >
              <option value="dark">Темная</option>
              <option value="light">Светлая</option>
            </select>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <input
            id="telegram"
            type="checkbox"
            checked={profile.telegramLinked}
            onChange={(event) => updateProfile({ telegramLinked: event.target.checked })}
          />
          <label htmlFor="telegram" className="text-sm">
            Telegram привязан (заглушка)
          </label>
        </div>
      </Card>

      <Card className="space-y-4">
        <SectionHeader title="Экспорт / Импорт" subtitle="Данные сохраняются локально" />
        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() =>
              downloadJson(
                {
                  schemaVersion: 1,
                  skills,
                  tasks,
                  history,
                  lootbox,
                  profile,
                  bugReports,
                  rewards,
                  proEnabled
                },
                "rpg-data.json"
              )
            }
          >
            Экспорт JSON
          </Button>
          <Button variant="secondary" onClick={() => fileRef.current?.click()}>
            Импорт JSON
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleImport(file);
            }}
          />
          <Button
            variant="danger"
            onClick={() => {
              resetAll();
              pushToast("Данные сброшены", "success");
            }}
          >
            Сбросить все
          </Button>
        </div>
      </Card>
    </div>
  );
}
