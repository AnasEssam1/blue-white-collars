"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type ThemeContextValue = {
  isBlack: boolean;
  setIsBlack: React.Dispatch<React.SetStateAction<boolean>>;
  toggleTheme: () => void;
};

const STORAGE_KEY = "bwcr_is_black_theme";

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isBlack, setIsBlack] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  // قراءة الحالة المحفوظة عند أول تحميل في المتصفح
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "true") {
        setIsBlack(true);
      } else if (saved === "false") {
        setIsBlack(false);
      }
    } catch {
      // تجاهل أخطاء التخزين في أوضاع التصفح المقيدة
    } finally {
      setHydrated(true);
    }
  }, []);

  // حفظ أي تغيير في localStorage ومزامنته مع باقي التبويبات/الصفحات
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(isBlack));
      document.documentElement.classList.toggle("dark", isBlack);
    } catch {
      // تجاهل أخطاء التخزين
    }
  }, [isBlack, hydrated]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue !== null) {
        setIsBlack(event.newValue === "true");
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    setIsBlack((prev) => !prev);
  }, []);

  return (
    <ThemeContext.Provider value={{ isBlack, setIsBlack, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme يجب أن يُستخدم داخل ThemeProvider");
  }
  return ctx;
}