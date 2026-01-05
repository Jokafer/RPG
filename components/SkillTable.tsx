"use client";

import { Pencil, Trash2, Zap } from "lucide-react";
import { Skill } from "@/lib/types";
import { getSkillLevel, getSkillRank } from "@/lib/utils";
import { Badge } from "@/components/Badge";
import { ProgressBar } from "@/components/ProgressBar";
import { Button } from "@/components/Button";

export const SkillTable = ({
  skills,
  selectedSkillId,
  onSelect,
  onEdit,
  onDelete,
  onQuickXp
}: {
  skills: Skill[];
  selectedSkillId: string | null;
  onSelect: (id: string) => void;
  onEdit: (skill: Skill) => void;
  onDelete: (skill: Skill) => void;
  onQuickXp: (skill: Skill, amount: number) => void;
}) => (
  <div className="overflow-hidden rounded-2xl border border-white/10">
    <table className="min-w-full text-sm">
      <thead className="bg-white/5 text-left text-xs uppercase text-muted">
        <tr>
          <th className="px-4 py-3 font-medium">Навык</th>
          <th className="px-4 py-3 font-medium">Уровень</th>
          <th className="px-4 py-3 font-medium">Прогресс</th>
          <th className="px-4 py-3 font-medium">Действия</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-white/10">
        {skills.map((skill) => {
          const level = getSkillLevel(skill.xp);
          const rank = getSkillRank(level);
          return (
            <tr
              key={skill.id}
              className={
                selectedSkillId === skill.id
                  ? "bg-white/5"
                  : "hover:bg-white/5 transition"
              }
              onClick={() => onSelect(skill.id)}
            >
              <td className="px-4 py-3">
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-white">{skill.name}</span>
                  <span className="text-xs text-muted">{skill.goal}</span>
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <Badge tone="accent">Lvl {level}</Badge>
                  <Badge tone="neutral">{rank}</Badge>
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-col gap-2">
                  <ProgressBar
                    value={
                      skill.xp === 0
                        ? 0
                        : ((skill.xp % 100) / 100) * 100 || 100
                    }
                    color={skill.color}
                  />
                  <span className="text-xs text-muted">{skill.xp} XP</span>
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(event) => {
                      event.stopPropagation();
                      onQuickXp(skill, 10);
                    }}
                  >
                    <Zap className="h-3 w-3" /> +10
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(event) => {
                      event.stopPropagation();
                      onEdit(skill);
                    }}
                  >
                    <Pencil className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(event) => {
                      event.stopPropagation();
                      onDelete(skill);
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);
