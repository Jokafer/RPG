"use client";

import { useEffect, useMemo, useState } from "react";
import { History, Plus } from "lucide-react";
import { Card } from "@/components/Card";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { ProgressBar } from "@/components/ProgressBar";
import { SkillTable } from "@/components/SkillTable";
import { TaskList } from "@/components/TaskList";
import { EmptyState } from "@/components/EmptyState";
import { Modal } from "@/components/Modal";
import { SkillNotes } from "@/components/SkillNotes";
import { QuickXpButtons } from "@/components/QuickXpButtons";
import { useToast } from "@/components/ToastProvider";
import { useStore } from "@/lib/store";
import { Skill, Task, TaskType } from "@/lib/types";
import { createId, getSkillLevel, getSkillRank } from "@/lib/utils";
import Link from "next/link";

const taskTypeLabels: Record<TaskType, string> = {
  repeat: "Повторяющиеся",
  short: "Краткосрочные",
  medium: "Среднесрочные",
  long: "Долгосрочные"
};

export default function HomePage() {
  const { pushToast } = useToast();
  const {
    skills,
    tasks,
    selectedSkillId,
    setSelectedSkill,
    addSkill,
    updateSkill,
    removeSkill,
    addTask,
    updateTask,
    removeTask,
    toggleTaskDone,
    adjustXp,
    addSkillNote,
    removeSkillNote,
    proEnabled,
    profile,
    history
  } = useStore();

  const selectedSkill = skills.find((skill) => skill.id === selectedSkillId) ?? skills[0];
  const filteredTasks = tasks.filter((task) => task.skillId === selectedSkill?.id);
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [xpModalOpen, setXpModalOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskType, setTaskType] = useState<TaskType>("repeat");
  const [negativeXp, setNegativeXp] = useState(10);
  const [negativeReason, setNegativeReason] = useState("");
  const [negativeSkillId, setNegativeSkillId] = useState<string | null>(null);

  const totalXp = skills.reduce((sum, skill) => sum + skill.xp, 0);
  const playerLevel = Math.floor(totalXp / 200) + 1;

  useEffect(() => {
    setNegativeSkillId(selectedSkill?.id ?? null);
  }, [selectedSkill?.id]);

  const sortedSkills = useMemo(() => {
    if (!proEnabled) return skills;
    return [...skills].sort((a, b) => {
      const rankA = getSkillRank(getSkillLevel(a.xp));
      const rankB = getSkillRank(getSkillLevel(b.xp));
      const order = ["C", "B", "A", "S"];
      return order.indexOf(rankA) - order.indexOf(rankB);
    });
  }, [skills, proEnabled]);

  const taskByType = useMemo(() => {
    return filteredTasks.filter((task) => task.type === taskType);
  }, [filteredTasks, taskType]);

  const handleSaveSkill = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const goal = String(formData.get("goal") || "").trim();
    const checklistRaw = String(formData.get("checklist") || "");
    if (!name) return;
    const checklistTemplate = checklistRaw
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((text) => ({ id: createId(), text }));
    const color = String(formData.get("color") || "#7c5cff");
    if (editingSkill) {
      updateSkill(editingSkill.id, { name, goal, checklistTemplate, color });
      pushToast("Навык обновлен", "success");
    } else {
      const result = addSkill({ name, goal, checklistTemplate, color });
      if (!result.ok) {
        pushToast(result.message ?? "Лимит навыков", "info");
        return;
      }
      if (result.skill) setSelectedSkill(result.skill.id);
      pushToast("Навык создан", "success");
    }
    setEditingSkill(null);
    setSkillModalOpen(false);
  };

  const handleSaveTask = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSkill) return;
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") || "").trim();
    const xpReward = Number(formData.get("xpReward") || 0);
    const cadence = String(formData.get("cadence") || "daily") as "daily" | "weekly";
    const targetPerWeek = Number(formData.get("targetPerWeek") || 1);
    if (!title) return;
    const payload: Omit<Task, "id" | "createdAt"> = {
      skillId: selectedSkill.id,
      type: taskType,
      title,
      xpReward,
      checklist: [],
      repeat:
        taskType === "repeat"
          ? { cadence, targetPerWeek, completedDayKeys: [] }
          : undefined,
      doneAt: null
    };
    if (editingTask) {
      updateTask(editingTask.id, payload);
      pushToast("Цель обновлена", "success");
    } else {
      addTask(payload);
      pushToast("Цель создана", "success");
    }
    setEditingTask(null);
    setTaskModalOpen(false);
  };

  const handleQuickXp = (amount: number) => {
    if (!selectedSkill) return;
    adjustXp(selectedSkill.id, amount, `Быстрое +${amount} XP`);
    pushToast(`+${amount} XP к навыку`, "success");
  };

  return (
    <div className="space-y-6">
      <Card className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{selectedSkill?.name ?? "Персонаж"}</h1>
          <p className="text-sm text-muted">Игрок: {profile.displayName}</p>
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <span>Уровень {playerLevel}</span>
            <span className="text-muted">{totalXp} XP всего</span>
          </div>
          <ProgressBar value={((totalXp % 200) / 200) * 100} />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => setXpModalOpen(true)}>
            −XP
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setHistoryOpen(true)}>
            <History className="h-4 w-4" />
            История
          </Button>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="space-y-4">
          <SectionHeader
            title="Навыки"
            subtitle="Таблица прогресса по навыкам"
            action={
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setEditingSkill(null);
                  setSkillModalOpen(true);
                }}
              >
                <Plus className="h-4 w-4" /> Добавить
              </Button>
            }
          />
          <QuickXpButtons
            onAdd={handleQuickXp}
            onSubtract={() => setXpModalOpen(true)}
          />
          {sortedSkills.length ? (
            <SkillTable
              skills={sortedSkills}
              selectedSkillId={selectedSkill?.id ?? null}
              onSelect={(id) => setSelectedSkill(id)}
              onEdit={(skill) => {
                setEditingSkill(skill);
                setSkillModalOpen(true);
              }}
              onDelete={(skill) => removeSkill(skill.id)}
              onQuickXp={(skill, amount) => {
                adjustXp(skill.id, amount, `Быстрое +${amount} XP`);
                pushToast(`+${amount} XP`, "success");
              }}
            />
          ) : (
            <EmptyState title="Нет навыков" subtitle="Создайте первый навык" />
          )}
        </Card>

        <Card className="space-y-4">
          <SectionHeader
            title={`Цели для: ${selectedSkill?.name ?? "Навык"}`}
            subtitle="Выберите тип задач и ведите прогресс"
            action={
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  if (!selectedSkill) return;
                  setEditingTask(null);
                  setTaskModalOpen(true);
                }}
              >
                <Plus className="h-4 w-4" /> Добавить цель
              </Button>
            }
          />
          <div className="flex flex-wrap gap-2">
            {(Object.keys(taskTypeLabels) as TaskType[]).map((type) => (
              <button
                key={type}
                onClick={() => setTaskType(type)}
                className={`rounded-full px-3 py-1 text-xs border border-white/10 ${
                  taskType === type ? "bg-accentSoft text-accent" : "text-muted"
                }`}
              >
                {taskTypeLabels[type]}
              </button>
            ))}
          </div>
          {!selectedSkill ? (
            <EmptyState title="Выберите навык" subtitle="Кликните на строку навыка слева" />
          ) : taskByType.length ? (
            <TaskList
              tasks={taskByType}
              onToggle={(task) => {
                const result = toggleTaskDone(task.id);
                pushToast(result.message, result.ok ? "success" : "info");
              }}
              onEdit={(task) => {
                setEditingTask(task);
                setTaskModalOpen(true);
              }}
              onDelete={(task) => removeTask(task.id)}
              showStreak={proEnabled}
            />
          ) : (
            <EmptyState title="Пока нет задач" subtitle="Добавьте первую цель" />
          )}

          {selectedSkill ? (
            <SkillNotes
              skill={selectedSkill}
              onAdd={(text) => addSkillNote(selectedSkill.id, text)}
              onRemove={(noteId) => removeSkillNote(selectedSkill.id, noteId)}
            />
          ) : null}
        </Card>
      </div>

      <Modal open={skillModalOpen} onClose={() => setSkillModalOpen(false)} title="Навык">
        <form className="space-y-4" onSubmit={handleSaveSkill}>
          <div className="space-y-2">
            <label className="text-xs text-muted">Название</label>
            <input
              name="name"
              defaultValue={editingSkill?.name}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Цель навыка</label>
            <input
              name="goal"
              defaultValue={editingSkill?.goal}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Чек-лист навыка</label>
            <textarea
              name="checklist"
              defaultValue={editingSkill?.checklistTemplate?.map((item) => item.text).join("\n")}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
              rows={4}
              placeholder="Каждый пункт с новой строки"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Цвет прогресса (PRO)</label>
            <input
              name="color"
              type="color"
              defaultValue={editingSkill?.color ?? "#7c5cff"}
              disabled={!proEnabled}
              className="h-10 w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setSkillModalOpen(false)}>
              Отмена
            </Button>
            <Button type="submit" variant="primary">
              Сохранить
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={taskModalOpen} onClose={() => setTaskModalOpen(false)} title="Цель">
        <form className="space-y-4" onSubmit={handleSaveTask}>
          <div className="space-y-2">
            <label className="text-xs text-muted">Название</label>
            <input
              name="title"
              defaultValue={editingTask?.title}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
              required
            />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs text-muted">XP награда</label>
              <input
                name="xpReward"
                type="number"
                min={1}
                defaultValue={editingTask?.xpReward ?? 20}
                className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
              />
            </div>
            {taskType === "repeat" ? (
              <div className="space-y-2">
                <label className="text-xs text-muted">Каденция</label>
                <select
                  name="cadence"
                  defaultValue={editingTask?.repeat?.cadence ?? "daily"}
                  className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
                >
                  <option value="daily">Ежедневно</option>
                  <option value="weekly">Еженедельно</option>
                </select>
              </div>
            ) : null}
          </div>
          {taskType === "repeat" ? (
            <div className="space-y-2">
              <label className="text-xs text-muted">Цель в неделю</label>
              <input
                name="targetPerWeek"
                type="number"
                min={1}
                defaultValue={editingTask?.repeat?.targetPerWeek ?? 3}
                className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
              />
            </div>
          ) : null}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setTaskModalOpen(false)}>
              Отмена
            </Button>
            <Button type="submit" variant="primary">
              Сохранить
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={xpModalOpen} onClose={() => setXpModalOpen(false)} title="Списать XP">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs text-muted">Сколько XP списать</label>
            <input
              type="number"
              min={1}
              value={negativeXp}
              onChange={(event) => setNegativeXp(Number(event.target.value))}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Причина</label>
            <input
              value={negativeReason}
              onChange={(event) => setNegativeReason(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
              placeholder="Например, пропустил тренировку"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted">Навык</label>
            <select
              value={negativeSkillId ?? ""}
              onChange={(event) => setNegativeSkillId(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
            >
              {skills.map((skill) => (
                <option key={skill.id} value={skill.id}>
                  {skill.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setXpModalOpen(false)}>
              Отмена
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (!negativeSkillId) return;
                adjustXp(negativeSkillId, -Math.abs(negativeXp), negativeReason || "Минус XP");
                pushToast("XP списано", "success");
                setXpModalOpen(false);
              }}
            >
              Списать
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={historyOpen} onClose={() => setHistoryOpen(false)} title="История действий">
        <div className="space-y-3 text-sm">
          {history.length ? (
            history.slice(0, 8).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-2"
              >
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-muted">{new Date(item.at).toLocaleString()}</p>
                </div>
                <div className="text-xs text-muted">
                  {item.deltaXp >= 0 ? `+${item.deltaXp}` : item.deltaXp} XP
                </div>
              </div>
            ))
          ) : (
            <EmptyState title="История пуста" subtitle="Добавьте активности" />
          )}
        </div>
      </Modal>

      <Card className="flex flex-wrap items-center justify-between gap-3">
        <SectionHeader title="Дополнительные разделы" subtitle="Обучение, настройки и поддержка" />
        <div className="flex flex-wrap gap-2">
          <Link href="/training">
            <Button variant="secondary" size="sm">
              Обучение
            </Button>
          </Link>
          <Link href="/settings">
            <Button variant="secondary" size="sm">
              Настройки
            </Button>
          </Link>
          <Link href="/bugs">
            <Button variant="secondary" size="sm">
              Баги/Идеи
            </Button>
          </Link>
          <Link href="/guilds">
            <Button variant="secondary" size="sm">
              Гильдии
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
