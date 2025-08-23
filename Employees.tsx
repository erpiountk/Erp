import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/hooks/use-toast";

interface Employee {
  id: string;
  name: string;
  code: string;
  title: string;
  department: string;
  salary: number;
}

const LS_KEY = "erp_employees";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Employee, "id">>({ name: "", code: "", title: "", department: "", salary: 0 });

  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) setEmployees(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(employees));
  }, [employees]);

  const reset = () => {
    setForm({ name: "", code: "", title: "", department: "", salary: 0 });
    setEditingId(null);
  };

  const onSubmit = () => {
    if (!form.name || !form.code) return toast({ title: "الرجاء إدخال الاسم والكود" });
    if (editingId) {
      setEmployees((prev) => prev.map((e) => (e.id === editingId ? { ...e, ...form } : e)));
      toast({ title: "تم تحديث الموظف" });
    } else {
      const id = crypto.randomUUID();
      setEmployees((prev) => [...prev, { id, ...form }]);
      toast({ title: "تم إضافة موظف" });
    }
    reset();
  };

  const onEdit = (e: Employee) => {
    setEditingId(e.id);
    setForm({ name: e.name, code: e.code, title: e.title, department: e.department, salary: e.salary });
  };

  const onDelete = (id: string) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
    toast({ title: "تم الحذف" });
  };

  const exportCSV = () => {
    const header = ["id", "name", "code", "title", "department", "salary"];
    const rows = employees.map((e) => [e.id, e.name, e.code, e.title, e.department, e.salary]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "employees.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const totalSalary = useMemo(() => employees.reduce((s, e) => s + Number(e.salary || 0), 0), [employees]);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-bold mb-2">إدارة الموظفين</h1>
        <p className="text-muted-foreground">إنشاء وتعديل بيانات الموظفين مع حفظ محلي وتجربة سريعة.</p>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>بيانات الموظف</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-5 gap-3">
          <Input placeholder="الاسم" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
          <Input placeholder="الكود" value={form.code} onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))} />
          <Input placeholder="المسمى الوظيفي" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
          <Select value={form.department} onValueChange={(v) => setForm((f) => ({ ...f, department: v }))}>
            <SelectTrigger>
              <SelectValue placeholder="القسم" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="المبيعات">المبيعات</SelectItem>
              <SelectItem value="المحاسبة">المحاسبة</SelectItem>
              <SelectItem value="الإنتاج">الإنتاج</SelectItem>
              <SelectItem value="الإدارة">الإدارة</SelectItem>
            </SelectContent>
          </Select>
          <Input type="number" placeholder="الراتب" value={form.salary} onChange={(e) => setForm((f) => ({ ...f, salary: Number(e.target.value) }))} />
          <div className="col-span-full flex gap-2">
            <Button onClick={onSubmit}>{editingId ? "تحديث" : "إضافة"}</Button>
            <Button variant="secondary" onClick={reset}>تفريغ</Button>
            <Button variant="secondary" onClick={exportCSV}>تصدير CSV</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>قائمة الموظفين</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>الاسم</TableHead>
                  <TableHead>الكود</TableHead>
                  <TableHead>المسمى</TableHead>
                  <TableHead>القسم</TableHead>
                  <TableHead>الراتب</TableHead>
                  <TableHead className="text-right">إجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell>{e.name}</TableCell>
                    <TableCell>{e.code}</TableCell>
                    <TableCell>{e.title}</TableCell>
                    <TableCell>{e.department}</TableCell>
                    <TableCell>{e.salary.toLocaleString()}</TableCell>
                    <TableCell className="text-right space-x-2 space-x-reverse">
                      <Button variant="secondary" onClick={() => onEdit(e)}>تعديل</Button>
                      <Button variant="destructive" onClick={() => onDelete(e.id)}>حذف</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="mt-4 text-sm text-muted-foreground">إجمالي الرواتب: {totalSalary.toLocaleString()} </div>
        </CardContent>
      </Card>
    </div>
  );
}
