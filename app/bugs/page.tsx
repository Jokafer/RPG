"use client";

import { useState } from "react";
import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { useToast } from "@/components/ToastProvider";
import { useStore } from "@/lib/store";

export default function BugsPage() {
  const { bugReports, addBugReport } = useStore();
  const { pushToast } = useToast();
  const [screenshots, setScreenshots] = useState<string[]>([]);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const readers = Array.from(files).slice(0, 5 - screenshots.length);
    readers.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setScreenshots((prev) => [...prev, String(reader.result)]);
      };
      reader.readAsDataURL(file);
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader title="Баги и предложения" subtitle="Оставьте отзыв локально" />
      </Card>

      <Card>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const kind = String(data.get("kind") || "bug") as "bug" | "idea";
            const title = String(data.get("title") || "").trim();
            const description = String(data.get("description") || "").trim();
            if (!title) return;
            addBugReport({ kind, title, description, screenshots });
            pushToast("Спасибо за сообщение!", "success");
            setScreenshots([]);
            event.currentTarget.reset();
          }}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs text-muted">Тип</label>
              <select
                name="kind"
                className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
              >
                <option value="bug">Баг</option>
                <option value="idea">Идея</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-muted">Заголовок</label>
              <input
                name="title"
                className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Описание</label>
            <textarea
              name="description"
              rows={4}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Скриншоты (до 5)</label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(event) => handleFiles(event.target.files)}
              className="w-full text-xs text-muted"
            />
            {screenshots.length ? (
              <div className="flex flex-wrap gap-2">
                {screenshots.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt="screenshot"
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                ))}
              </div>
            ) : null}
          </div>
          <Button variant="primary" type="submit">
            Отправить
          </Button>
        </form>
      </Card>

      <Card className="space-y-4">
        <SectionHeader title="Отправленные" subtitle={`${bugReports.length} записей`} />
        {bugReports.length ? (
          <div className="space-y-3">
            {bugReports.map((report) => (
              <div
                key={report.id}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{report.title}</span>
                  <span className="text-xs text-muted">{report.kind}</span>
                </div>
                <p className="text-xs text-muted">{report.description || "—"}</p>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState title="Пока нет заявок" subtitle="Заполните форму выше" />
        )}
      </Card>
    </div>
  );
}
