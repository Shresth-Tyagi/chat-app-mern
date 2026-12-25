import { create } from "zustand";

// Theme localStorage me save hota hai, taaki refresh ke baad bhi wahi rahe
export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("chat-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("chat-theme", theme);
    set({ theme });
  },
}));
