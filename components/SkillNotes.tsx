"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/Button";
import { Skill } from "@/lib/types";

export const SkillNotes = ({
  skill,
  onAdd,
  onRemove
}: {
  skill: Skill;
  onAdd: (text: string) => void;
  onRemove: (noteId: string) => void;
}) => {
  const [text, setText] = useState("");

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Заметки</h4>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            if (!text.trim()) return;
            onAdd(text.trim());
            setText("");
          }}
        >
          <Plus className="h-3 w-3" /> Добавить
        </Button>
      </div>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={3}
        className="w-full rounded-2xl border border-white/10 bg-panel px-3 py-2 text-sm"
        placeholder="Новая заметка"
      />
      <div className="space-y-2">
        {skill.notes.map((note) => (
          <div
            key={note.id}
            className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs"
          >
            <span>{note.text}</span>
            <button
              className="text-muted hover:text-white"
              onClick={() => onRemove(note.id)}
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
