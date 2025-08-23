import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Users2, Calculator, ShoppingCart, Package, Factory, BarChart2, Settings, Bell, Activity } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useI18n } from "@/context/i18n";

const items = [
  { titleKey: "dashboard", url: "/", icon: LayoutDashboard },
  { titleKey: "employees", url: "/hr/employees", icon: Users2 },
  { titleKey: "accounting", url: "/module/accounting", icon: Calculator },
  { titleKey: "sales", url: "/module/sales", icon: ShoppingCart },
  { titleKey: "purchases", url: "/module/purchases", icon: ShoppingCart },
  { titleKey: "inventory", url: "/module/inventory", icon: Package },
  { titleKey: "production", url: "/module/production", icon: Factory },
  { titleKey: "reports", url: "/module/reports", icon: BarChart2 },
  { titleKey: "notifications", url: "/module/notifications", icon: Bell },
  { titleKey: "activities", url: "/module/activities", icon: Activity },
  { titleKey: "settings", url: "/module/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const currentPath = location.pathname;
  const { t } = useI18n();

  const isActive = (path: string) => currentPath === path;
  // const isExpanded = items.some((i) => isActive(i.url));
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive ? "bg-muted text-primary font-medium" : "hover:bg-muted/50";

  return (
    <Sidebar className={collapsed ? "w-14" : "w-60"} collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t("modules")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={getNavCls}>
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{t(item.titleKey as any)}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
