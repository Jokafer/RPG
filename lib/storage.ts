import { AppState, Skill, Task } from "./types";
import { createId } from "./utils";

export const STORAGE_KEY = "rpg-productivity:v1";

const createSeedSkill = (): Skill => ({
  id: createId(),
  name: "Чтение",
  goal: "Читать каждый день",
  xp: 120,
  createdAt: new Date().toISOString(),
  color: "#7c5cff",
  notes: [],
  checklistTemplate: [{ id: createId(), text: "Поставить таймер" }]
});

const createSeedTask = (skillId: string): Task => ({
  id: createId(),
  skillId,
  type: "repeat",
  title: "Почитать 15 минут",
  xpReward: 25,
  createdAt: new Date().toISOString(),
  checklist: [],
  repeat: {
    cadence: "daily",
    targetPerWeek: 5,
    completedDayKeys: []
  },
  doneAt: null
});

export const createSeedState = (): AppState => {
  const skill = createSeedSkill();
  return {
    schemaVersion: 1,
    skills: [skill],
    tasks: [createSeedTask(skill.id)],
    history: [],
    lootbox: {
      dayKey: "",
      opensToday: 0,
      inventory: [],
      coins: 0
    },
    profile: {
      displayName: "Герой",
      email: "hero@example.com",
      telegramLinked: false,
      resetTime: "05:00",
      theme: "dark"
    },
    bugReports: [],
    rewards: [],
    proEnabled: false
  };
};

export const loadState = (): AppState => {
  if (typeof window === "undefined") {
    return createSeedState();
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return createSeedState();
  try {
    const parsed = JSON.parse(raw) as AppState;
    if (parsed.schemaVersion !== 1) return createSeedState();
    return parsed;
  } catch {
    return createSeedState();
  }
};

export const saveState = (state: AppState) => {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};
