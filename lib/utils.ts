export const createId = () => crypto.randomUUID();

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const getSkillLevel = (xp: number) => Math.floor(xp / 100) + 1;

export const getSkillRank = (level: number) => {
  if (level >= 30) return "S";
  if (level >= 20) return "A";
  if (level >= 10) return "B";
  return "C";
};

export const formatDayKey = (date: Date, resetTime: string) => {
  const [hours, minutes] = resetTime.split(":").map(Number);
  const adjusted = new Date(date);
  adjusted.setHours(adjusted.getHours() - (hours ?? 0));
  adjusted.setMinutes(adjusted.getMinutes() - (minutes ?? 0));
  return adjusted.toISOString().slice(0, 10);
};

export const getWeekKey = (date: Date) => {
  const temp = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = temp.getUTCDay() || 7;
  temp.setUTCDate(temp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(temp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((temp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${temp.getUTCFullYear()}-W${weekNo}`;
};

export const downloadJson = (data: unknown, filename: string) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};
