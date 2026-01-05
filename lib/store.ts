import { create } from "zustand";
import { AppState, BugReport, HistoryItem, Reward, Skill, Task, TaskType } from "./types";
import { createSeedState } from "./storage";
import { clamp, createId, formatDayKey, getWeekKey } from "./utils";

export type StoreState = AppState & {
  selectedSkillId: string | null;
  setSelectedSkill: (id: string | null) => void;
  setStateFromStorage: (state: AppState) => void;
  addSkill: (payload: Pick<Skill, "name" | "goal" | "checklistTemplate" | "color">) => {
    ok: boolean;
    message?: string;
    skill?: Skill;
  };
  updateSkill: (id: string, payload: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  addSkillNote: (skillId: string, text: string) => void;
  removeSkillNote: (skillId: string, noteId: string) => void;
  addTask: (payload: Omit<Task, "id" | "createdAt">) => Task;
  updateTask: (id: string, payload: Partial<Task>) => void;
  removeTask: (id: string) => void;
  toggleTaskDone: (id: string) => { ok: boolean; message: string };
  adjustXp: (skillId: string, delta: number, title: string) => void;
  addHistory: (entry: HistoryItem) => void;
  openLootbox: () => { ok: boolean; message: string };
  addReward: (title: string, cost: number) => void;
  removeReward: (id: string) => void;
  redeemReward: (id: string) => { ok: boolean; message: string };
  addBugReport: (payload: Omit<BugReport, "id" | "createdAt">) => void;
  updateProfile: (payload: Partial<AppState["profile"]>) => void;
  resetAll: () => void;
  togglePro: (value: boolean) => void;
};

const createHistory = (entry: Omit<HistoryItem, "id" | "at">): HistoryItem => ({
  id: createId(),
  at: new Date().toISOString(),
  ...entry
});

export const useStore = create<StoreState>((set, get) => ({
  ...createSeedState(),
  selectedSkillId: null,
  setSelectedSkill: (id) => set({ selectedSkillId: id }),
  setStateFromStorage: (state) =>
    set((current) => ({
      ...current,
      ...state,
      selectedSkillId: state.skills[0]?.id ?? null
    })),
  addSkill: (payload) => {
    const proEnabled = get().proEnabled;
    if (!proEnabled && get().skills.length >= 10) {
      return { ok: false, message: "Лимит 10 навыков в Free" };
    }
    const skill: Skill = {
      id: createId(),
      name: payload.name,
      goal: payload.goal,
      xp: 0,
      createdAt: new Date().toISOString(),
      color: payload.color ?? "#7c5cff",
      notes: [],
      checklistTemplate: payload.checklistTemplate
    };
    set((state) => ({ skills: [...state.skills, skill] }));
    return { ok: true, skill };
  },
  updateSkill: (id, payload) =>
    set((state) => ({
      skills: state.skills.map((skill) => (skill.id === id ? { ...skill, ...payload } : skill))
    })),
  removeSkill: (id) =>
    set((state) => ({
      skills: state.skills.filter((skill) => skill.id !== id),
      tasks: state.tasks.filter((task) => task.skillId !== id),
      selectedSkillId: state.selectedSkillId === id ? null : state.selectedSkillId
    })),
  addSkillNote: (skillId, text) =>
    set((state) => ({
      skills: state.skills.map((skill) =>
        skill.id === skillId
          ? {
              ...skill,
              notes: [
                ...skill.notes,
                { id: createId(), text, createdAt: new Date().toISOString() }
              ]
            }
          : skill
      )
    })),
  removeSkillNote: (skillId, noteId) =>
    set((state) => ({
      skills: state.skills.map((skill) =>
        skill.id === skillId
          ? { ...skill, notes: skill.notes.filter((note) => note.id !== noteId) }
          : skill
      )
    })),
  addTask: (payload) => {
    const task: Task = {
      id: createId(),
      createdAt: new Date().toISOString(),
      ...payload
    };
    set((state) => ({ tasks: [...state.tasks, task] }));
    return task;
  },
  updateTask: (id, payload) =>
    set((state) => ({
      tasks: state.tasks.map((task) => (task.id === id ? { ...task, ...payload } : task))
    })),
  removeTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
  toggleTaskDone: (id) => {
    const state = get();
    const task = state.tasks.find((item) => item.id === id);
    if (!task) return { ok: false, message: "Задача не найдена" };
    const skill = state.skills.find((item) => item.id === task.skillId);
    if (!skill) return { ok: false, message: "Навык не найден" };
    const now = new Date();
    if (task.type === "repeat" && task.repeat) {
      const dayKey = formatDayKey(now, state.profile.resetTime);
      if (task.repeat.cadence === "daily") {
        if (task.repeat.completedDayKeys.includes(dayKey)) {
          return { ok: false, message: "Сегодня уже выполнено" };
        }
        const updated = {
          ...task,
          repeat: {
            ...task.repeat,
            completedDayKeys: [...task.repeat.completedDayKeys, dayKey]
          }
        };
        const xp = task.xpReward;
        set((s) => ({
          tasks: s.tasks.map((item) => (item.id === id ? updated : item)),
          skills: s.skills.map((item) =>
            item.id === skill.id ? { ...item, xp: clamp(item.xp + xp, 0, 999999) } : item
          ),
          history: [
            createHistory({
              kind: "task",
              title: `Повтор: ${task.title}`,
              skillId: skill.id,
              deltaXp: xp,
              deltaCoins: 0
            }),
            ...s.history
          ]
        }));
        return { ok: true, message: `+${xp} XP начислено` };
      }
      const weekKey = getWeekKey(now);
      const weekKeys = task.repeat.completedDayKeys.filter((key) => key.startsWith(weekKey));
      if (weekKeys.length >= task.repeat.targetPerWeek) {
        return { ok: false, message: "Лимит недели выполнен" };
      }
      const updated = {
        ...task,
        repeat: {
          ...task.repeat,
          completedDayKeys: [...task.repeat.completedDayKeys, `${weekKey}-${createId()}`]
        }
      };
      const xp = task.xpReward;
      set((s) => ({
        tasks: s.tasks.map((item) => (item.id === id ? updated : item)),
        skills: s.skills.map((item) =>
          item.id === skill.id ? { ...item, xp: clamp(item.xp + xp, 0, 999999) } : item
        ),
        history: [
          createHistory({
            kind: "task",
            title: `Повтор (неделя): ${task.title}`,
            skillId: skill.id,
            deltaXp: xp,
            deltaCoins: 0
          }),
          ...s.history
        ]
      }));
      return { ok: true, message: `+${xp} XP начислено` };
    }
    if (task.doneAt) return { ok: false, message: "Уже выполнено" };
    const xp = task.xpReward;
    set((s) => ({
      tasks: s.tasks.map((item) =>
        item.id === id ? { ...item, doneAt: new Date().toISOString() } : item
      ),
      skills: s.skills.map((item) =>
        item.id === skill.id ? { ...item, xp: clamp(item.xp + xp, 0, 999999) } : item
      ),
      history: [
        createHistory({
          kind: "task",
          title: `Задача: ${task.title}`,
          skillId: skill.id,
          deltaXp: xp,
          deltaCoins: 0
        }),
        ...s.history
      ]
    }));
    return { ok: true, message: `+${xp} XP начислено` };
  },
  adjustXp: (skillId, delta, title) =>
    set((state) => ({
      skills: state.skills.map((skill) =>
        skill.id === skillId ? { ...skill, xp: clamp(skill.xp + delta, 0, 999999) } : skill
      ),
      history: [
        createHistory({
          kind: "adjust",
          title,
          skillId,
          deltaXp: delta,
          deltaCoins: 0
        }),
        ...state.history
      ]
    })),
  addHistory: (entry) => set((state) => ({ history: [entry, ...state.history] })),
  openLootbox: () => {
    const state = get();
    if (!state.proEnabled) return { ok: false, message: "Только для PRO" };
    const todayKey = formatDayKey(new Date(), state.profile.resetTime);
    const lootbox =
      state.lootbox.dayKey === todayKey
        ? state.lootbox
        : { ...state.lootbox, dayKey: todayKey, opensToday: 0 };
    if (lootbox.opensToday >= 3) return { ok: false, message: "Лимит лутбоксов" };
    const xpReward = Math.floor(Math.random() * 60) + 20;
    const coinsReward = Math.floor(Math.random() * 20) + 5;
    const cosmetic = `Косметика #${Math.floor(Math.random() * 999)}`;
    const skillId = state.selectedSkillId ?? state.skills[0]?.id;
    if (skillId) {
      set((s) => ({
        skills: s.skills.map((skill) =>
          skill.id === skillId ? { ...skill, xp: clamp(skill.xp + xpReward, 0, 999999) } : skill
        )
      }));
    }
    set((s) => ({
      lootbox: {
        dayKey: todayKey,
        opensToday: lootbox.opensToday + 1,
        inventory: [cosmetic, ...lootbox.inventory].slice(0, 8),
        coins: lootbox.coins + coinsReward
      },
      history: [
        createHistory({
          kind: "lootbox",
          title: "Открыт лутбокс",
          skillId,
          deltaXp: xpReward,
          deltaCoins: coinsReward,
          meta: { cosmetic }
        }),
        ...s.history
      ]
    }));
    return { ok: true, message: `+${xpReward} XP и +${coinsReward} монет` };
  },
  addReward: (title, cost) =>
    set((state) => ({
      rewards: [
        { id: createId(), title, cost, createdAt: new Date().toISOString() },
        ...state.rewards
      ]
    })),
  removeReward: (id) =>
    set((state) => ({ rewards: state.rewards.filter((reward) => reward.id !== id) })),
  redeemReward: (id) => {
    const reward = get().rewards.find((item) => item.id === id);
    if (!reward) return { ok: false, message: "Награда не найдена" };
    const { coins } = get().lootbox;
    if (coins < reward.cost) return { ok: false, message: "Недостаточно монет" };
    set((state) => ({
      lootbox: { ...state.lootbox, coins: state.lootbox.coins - reward.cost }
    }));
    return { ok: true, message: "Награда получена" };
  },
  addBugReport: (payload) =>
    set((state) => ({
      bugReports: [
        {
          id: createId(),
          createdAt: new Date().toISOString(),
          ...payload
        },
        ...state.bugReports
      ]
    })),
  updateProfile: (payload) =>
    set((state) => ({
      profile: { ...state.profile, ...payload }
    })),
  resetAll: () => set(() => ({ ...createSeedState(), selectedSkillId: null })),
  togglePro: (value) => set({ proEnabled: value })
}));

export const getTasksByType = (tasks: Task[], type: TaskType) =>
  tasks.filter((task) => task.type === type);
