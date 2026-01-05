"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";
import { Table } from "@/components/Table";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/Button";
import { useToast } from "@/components/ToastProvider";
import { useStore } from "@/lib/store";
import { Task, TaskType } from "@/lib/types";

const columns: { type: TaskType; title: string }[] = [
  { type: "repeat", title: "Повторяющиеся" },
  { type: "short", title: "Краткосрочные" },
  { type: "medium", title: "Среднесрочные" },
  { type: "long", title: "Долгосрочные" }
];

export default function SummaryPage() {
  const [query, setQuery] = useState("");
  const { tasks, toggleTaskDone, removeTask } = useStore();
  const { pushToast } = useToast();

  const filtered = useMemo(() => {
    const lower = query.toLowerCase();
    return tasks.filter((task) => task.title.toLowerCase().includes(lower));
  }, [tasks, query]);

  const renderRows = (items: Task[]) =>
    items.map((task) => (
      <tr key={task.id} className="text-sm">
        <td className="px-4 py-3">
          <input
            type="checkbox"
            checked={Boolean(task.doneAt)}
            onChange={() => {
              const result = toggleTaskDone(task.id);
              pushToast(result.message, result.ok ? "success" : "info");
            }}
          />
        </td>
        <td className="px-4 py-3">
          <div className="flex flex-col">
            <span className="font-medium">{task.title}</span>
            <span className="text-xs text-muted">+{task.xpReward} XP</span>
          </div>
        </td>
        <td className="px-4 py-3 text-right">
          <Button variant="ghost" size="sm" onClick={() => removeTask(task.id)}>
            Удалить
          </Button>
        </td>
      </tr>
    ));

  return (
    <div className="space-y-6">
      <Card>
        <SectionHeader title="Сводка задач" subtitle="Быстрый обзор по типам" />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск по названию"
            className="w-64 rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
          />
        </div>
      </Card>
      <div className="grid gap-6 xl:grid-cols-2 2xl:grid-cols-4">
        {columns.map((column) => {
          const items = filtered.filter((task) => task.type === column.type);
          return (
            <Card key={column.type} className="flex flex-col gap-4">
              <SectionHeader title={column.title} subtitle={`${items.length} задач`} />
              <div className="max-h-[420px] overflow-auto">
                {items.length ? (
                  <Table headers={["", "Задача", ""]} rows={renderRows(items)} />
                ) : (
                  <EmptyState title="Нет задач" subtitle="Создайте цель на главной" />
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
