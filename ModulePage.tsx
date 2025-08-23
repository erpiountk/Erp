import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const titles: Record<string, string> = {
  accounting: "وحدة المحاسبة",
  sales: "وحدة المبيعات",
  purchases: "وحدة المشتريات",
  inventory: "وحدة المخزون",
  production: "وحدة الإنتاج",
  reports: "وحدة التقارير",
  notifications: "التنبيهات",
  activities: "الأنشطة الأخيرة",
  settings: "إعدادات النظام",
};

export default function ModulePage() {
  const { slug } = useParams();
  const title = titles[slug ?? ""] || "وحدة غير معروفة";
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      <Card>
        <CardHeader>
          <CardTitle>قريبًا</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">سيتم إضافة واجهات وقوائم وتقارير هذه الوحدة في المراحل القادمة.</p>
        </CardContent>
      </Card>
    </div>
  );
}
