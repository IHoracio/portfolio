import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Language = "es" | "en";
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
} | null>(null);

function initialLanguage(): Language {
  try {
    return localStorage.getItem("portfolio.language") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = `Mario Martín Morilla — ${language === "es" ? "Desarrollo frontend y sistemas" : "Frontend development & systems"}`;
    try {
      localStorage.setItem("portfolio.language", language);
    } catch {
      // The language selector still works when storage is disabled.
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("Missing LanguageProvider");
  return context;
}
