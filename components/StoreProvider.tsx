"use client";

import { useEffect } from "react";
import { loadState, saveState } from "@/lib/storage";
import { useStore } from "@/lib/store";

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const data = loadState();
    useStore.getState().setStateFromStorage(data);
    const unsub = useStore.subscribe((state) => {
      saveState({
        schemaVersion: 1,
        skills: state.skills,
        tasks: state.tasks,
        history: state.history,
        lootbox: state.lootbox,
        profile: state.profile,
        bugReports: state.bugReports,
        rewards: state.rewards,
        proEnabled: state.proEnabled
      });
    });
    return () => {
      unsub();
    };
  }, []);

  return <>{children}</>;
};
