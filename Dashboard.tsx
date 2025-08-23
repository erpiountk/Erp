import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Bar, BarChart, Pie, PieChart, Cell } from "recharts";
import { useI18n } from "@/context/i18n";

const salesData = [
  { name: "Jan", value: 18 },
  { name: "Feb", value: 24 },
  { name: "Mar", value: 20 },
  { name: "Apr", value: 28 },
  { name: "May", value: 35 },
  { name: "Jun", value: 31 },
];

const expensesData = [
  { name: "Operations", value: 400 },
  { name: "Marketing", value: 300 },
  { name: "Salaries", value: 300 },
  { name: "Other", value: 200 },
];

const productivityData = [
  { name: "Team A", value: 62 },
  { name: "Team B", value: 54 },
  { name: "Team C", value: 72 },
  { name: "Team D", value: 49 },
];

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--muted-foreground))", "hsl(var(--secondary-foreground))"];

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <Card className="shadow-sm" style={{ boxShadow: "var(--shadow-elevated)" }}>
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

export default function Dashboard() {
  const { t } = useI18n();
  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">{t("dashboard")} | ERP</h1>
        <p className="text-muted-foreground">ERP | Smart operations, finance, HR and more</p>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="المبيعات" value="$124k" />
        <StatCard title="المصاريف" value="$78k" />
        <StatCard title="الموظفون" value="82" />
        <StatCard title="العملاء" value="1,245" />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>المبيعات حسب الوقت</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData}>
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>المصاريف حسب النوع</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={expensesData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {expensesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>إنتاجية الفرق</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productivityData}>
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(var(--accent))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">الوحدات السريعة</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <Link to="/hr/employees">
            <Card className="hover:translate-y-[-2px] transition-transform" style={{ boxShadow: "var(--shadow-soft)" }}>
              <CardHeader>
                <CardTitle className="text-base">{t("employees")}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
          <Link to="/module/accounting">
            <Card className="hover:translate-y-[-2px] transition-transform" style={{ boxShadow: "var(--shadow-soft)" }}>
              <CardHeader>
                <CardTitle className="text-base">{t("accounting")}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
          <Link to="/module/sales">
            <Card className="hover:translate-y-[-2px] transition-transform" style={{ boxShadow: "var(--shadow-soft)" }}>
              <CardHeader>
                <CardTitle className="text-base">{t("sales")}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
          <Link to="/module/purchases">
            <Card className="hover:translate-y-[-2px] transition-transform" style={{ boxShadow: "var(--shadow-soft)" }}>
              <CardHeader>
                <CardTitle className="text-base">{t("purchases")}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
          <Link to="/module/inventory">
            <Card className="hover:translate-y-[-2px] transition-transform" style={{ boxShadow: "var(--shadow-soft)" }}>
              <CardHeader>
                <CardTitle className="text-base">{t("inventory")}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
          <Link to="/module/reports">
            <Card className="hover:translate-y-[-2px] transition-transform" style={{ boxShadow: "var(--shadow-soft)" }}>
              <CardHeader>
                <CardTitle className="text-base">{t("reports")}</CardTitle>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </section>

      <div className="rounded-xl p-[1px]" style={{ background: "var(--gradient-primary)" }}>
        <Card>
          <CardHeader>
            <CardTitle>ابدأ الرحلة</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-between gap-4 flex-col sm:flex-row">
            <p className="text-muted-foreground">جهّز بياناتك وابدأ بتفعيل الوحدات المطلوبة خطوة بخطوة.</p>
            <Button asChild>
              <Link to="/hr/employees">إدارة الموظفين</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
