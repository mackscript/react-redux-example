import type { RootState } from "./store";

const STORAGE_KEY = "redux_mack";

export const loadState = (): RootState | undefined => {
  try {
    const serialzedState = localStorage.getItem(STORAGE_KEY);
    if (!serialzedState) return undefined;
    return JSON.parse(serialzedState);
  } catch {
    return undefined;
  }
};
export const saveState = (state: RootState) => {
  try {
    const serialzedState = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialzedState);
  } catch {
    // ignore write errors
  }
};
