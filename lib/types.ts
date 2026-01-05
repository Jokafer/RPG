export type TaskType = "repeat" | "short" | "medium" | "long";
export type RepeatCadence = "daily" | "weekly";

export type SkillNote = {
  id: string;
  text: string;
  createdAt: string;
};

export type SkillChecklistItem = {
  id: string;
  text: string;
};

export type Skill = {
  id: string;
  name: string;
  goal: string;
  xp: number;
  createdAt: string;
  color: string;
  notes: SkillNote[];
  checklistTemplate?: SkillChecklistItem[];
};

export type TaskChecklistItem = {
  id: string;
  text: string;
  done: boolean;
};

export type RepeatMeta = {
  cadence: RepeatCadence;
  targetPerWeek: number;
  completedDayKeys: string[];
};

export type Task = {
  id: string;
  skillId: string;
  type: TaskType;
  title: string;
  xpReward: number;
  createdAt: string;
  checklist: TaskChecklistItem[];
  repeat?: RepeatMeta;
  doneAt?: string | null;
};

export type HistoryKind = "task" | "adjust" | "lootbox";

export type HistoryItem = {
  id: string;
  at: string;
  kind: HistoryKind;
  title: string;
  skillId?: string;
  deltaXp: number;
  deltaCoins: number;
  meta?: Record<string, string>;
};

export type LootboxState = {
  dayKey: string;
  opensToday: number;
  inventory: string[];
  coins: number;
};

export type Profile = {
  displayName: string;
  email: string;
  telegramLinked: boolean;
  resetTime: string;
  theme: "dark" | "light";
};

export type BugReport = {
  id: string;
  createdAt: string;
  kind: "bug" | "idea";
  title: string;
  description: string;
  screenshots: string[];
};

export type Reward = {
  id: string;
  title: string;
  cost: number;
  createdAt: string;
};

export type AppState = {
  schemaVersion: 1;
  skills: Skill[];
  tasks: Task[];
  history: HistoryItem[];
  lootbox: LootboxState;
  profile: Profile;
  bugReports: BugReport[];
  rewards: Reward[];
  proEnabled: boolean;
};
