import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/context/i18n";
import { Languages } from "lucide-react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { lang, switchLang, t } = useI18n();
  return (
    <SidebarProvider>
      <header className="h-14 flex items-center border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/40" style={{ boxShadow: "var(--shadow-soft)" }}>
        <div className="container flex items-center gap-3">
          <SidebarTrigger />
          <h1 className="text-lg font-semibold">{t("dashboard")}</h1>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden md:block w-64">
              <Input placeholder={t("search_placeholder")} className="" />
            </div>
            <Button variant="secondary" onClick={() => switchLang(lang === "ar" ? "en" : "ar")}>
              <Languages className="h-4 w-4 mr-2" />
              {lang === "ar" ? "EN" : "AR"}
            </Button>
          </div>
        </div>
      </header>
      <div className="flex min-h-[calc(100vh-3.5rem)] w-full">
        <AppSidebar />
        <main className="flex-1">
          <div className="container py-6">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
