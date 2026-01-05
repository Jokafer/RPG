"use client";

import { CheckCircle2, Pencil, Trash2 } from "lucide-react";
import { Task } from "@/lib/types";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { cn } from "@/lib/cn";

export const TaskList = ({
  tasks,
  onToggle,
  onEdit,
  onDelete,
  showStreak
}: {
  tasks: Task[];
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  showStreak?: boolean;
}) => (
  <div className="flex flex-col gap-3">
    {tasks.map((task) => (
      <div
        key={task.id}
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3",
          task.doneAt ? "opacity-60" : ""
        )}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => onToggle(task)}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20"
            aria-label="Отметить"
          >
            {task.doneAt ? <CheckCircle2 className="h-4 w-4 text-success" /> : null}
          </button>
          <div>
            <p className="text-sm font-medium">{task.title}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
              <span>+{task.xpReward} XP</span>
              {task.type === "repeat" && task.repeat ? (
                <Badge tone="accent">
                  {task.repeat.cadence === "daily" ? "Ежедневно" : "Еженед."}
                </Badge>
              ) : null}
              {showStreak && task.repeat ? (
                <Badge tone="success">Стрик: {task.repeat.completedDayKeys.length}</Badge>
              ) : null}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => onEdit(task)}>
            <Pencil className="h-3 w-3" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => onDelete(task)}>
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </div>
    ))}
  </div>
);
