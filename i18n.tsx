import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Lang = "ar" | "en";

type Dict = Record<string, string>;

const dicts: Record<Lang, Dict> = {
  ar: {
    dashboard: "لوحة التحكم",
    search_placeholder: "ابحث في كل الوحدات...",
    hr: "الموارد البشرية",
    employees: "الموظفون",
    accounting: "المحاسبة",
    sales: "المبيعات",
    purchases: "المشتريات",
    inventory: "المخزون",
    production: "الإنتاج",
    reports: "التقارير",
    settings: "الإعدادات",
    notifications: "التنبيهات",
    activities: "الأنشطة",
    language: "اللغة",
    modules: "الوحدات",
  },
  en: {
    dashboard: "Dashboard",
    search_placeholder: "Search across modules...",
    hr: "Human Resources",
    employees: "Employees",
    accounting: "Accounting",
    sales: "Sales",
    purchases: "Purchases",
    inventory: "Inventory",
    production: "Production",
    reports: "Reports",
    settings: "Settings",
    notifications: "Notifications",
    activities: "Activities",
    language: "Language",
    modules: "Modules",
  },
};

interface I18nCtx {
  lang: Lang;
  t: (key: keyof typeof dicts.ar) => string;
  switchLang: (lang: Lang) => void;
}

const I18nContext = createContext<I18nCtx | null>(null);

export const I18nProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("lang") as Lang) || "ar");

  useEffect(() => {
    localStorage.setItem("lang", lang);
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const t = useCallback((key: keyof typeof dicts.ar) => dicts[lang][key] || key, [lang]);
  const switchLang = useCallback((l: Lang) => setLang(l), []);

  const value = useMemo(() => ({ lang, t, switchLang }), [lang, t, switchLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
};
