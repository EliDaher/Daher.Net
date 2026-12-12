import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, BoxIcon, Download, Wallet } from "lucide-react";
import { DataTable } from "@/components/dashboard/DataTable";
import { StatsCard } from "@/components/dashboard/StatsCard";
import AddBalanceForm from "@/components/invoices/AddBalanceForm";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { getBillCashReport, type BillCashReport } from "@/services/balance";

const localDate = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const categories = [
  { key: "internetTotal", label: "إنترنت" },
  { key: "elecTotal", label: "كهرباء" },
  { key: "waterTotal", label: "مياه" },
  { key: "phoneTotal", label: "أرضي" },
  { key: "otherTotal", label: "أخرى" },
] as const;
const amount = (value: number) => Number(value || 0).toLocaleString("en-EG");

function exportCsv(
  name: string,
  headers: string[],
  rows: (string | number)[][],
) {
  const escape = (value: string | number) =>
    '"' + String(value ?? "").replace(/"/g, '""') + '"';
  const csv =
    "\uFEFF" +
    [headers, ...rows].map((row) => row.map(escape).join(",")).join("\r\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
}

export default function BillBalance() {
  const queryClient = useQueryClient();
  const [from, setFrom] = useState(localDate);
  const [to, setTo] = useState(localDate);
  const [employee, setEmployee] = useState("all");
  const [category, setCategory] = useState("all");
  const [payIsOpen, setPayIsOpen] = useState(false);
  const [payOrInv, setPayOrInv] = useState("pay");
  const validRange = from <= to;
  const { data, isLoading, isError } = useQuery<BillCashReport>({
    queryKey: ["bill-cash-report", from, to, employee, category],
    queryFn: () => getBillCashReport({ from, to, employee, category }),
    enabled: validRange,
  });
  const period = from === to ? from : `${from} — ${to}`;
  const shownCategories = categories.filter(
    (item) => category === "all" || category === item.key,
  );
  const employeeColumns = [
    { key: "employee", label: "الموظف", sortable: true },
    ...shownCategories.map((item) => ({
      key: item.key,
      label: item.label,
      sortable: true,
    })),
    { key: "total", label: "الفواتير المصنفة", sortable: true },
    { key: "cashNet", label: "صافي كل الحركات", sortable: true },
    { key: "count", label: "كل الحركات", sortable: true },
  ];
  const movementColumns = [
    { key: "date", label: "التاريخ", sortable: true },
    { key: "employee", label: "الموظف", sortable: true },
    { key: "type", label: "النوع", sortable: true },
    { key: "source", label: "المصدر" },
    { key: "description", label: "الوصف" },
    { key: "amount", label: "المبلغ", sortable: true },
  ];
  return (
    <>
      <DashboardLayout>
        <div dir="rtl" className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold">
                تقرير الصندوق والفواتير
              </h1>
              <p className="text-sm text-muted-foreground">
                رصيد الصندوق العام وحركات الفترة، مع تفاصيل الفواتير المصنفة
              </p>
            </div>
            <div className="flex gap-2">
              <button
                className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
                onClick={() => {
                  setPayOrInv("pay");
                  setPayIsOpen(true);
                }}
              >
                قبض
              </button>
              <button
                className="rounded-md bg-destructive px-4 py-2 text-destructive-foreground"
                onClick={() => {
                  setPayOrInv("inv");
                  setPayIsOpen(true);
                }}
              >
                دفع
              </button>
            </div>
          </div>
          <div className="grid gap-3 rounded-lg border p-4 md:grid-cols-4">
            <label className="text-sm">
              من تاريخ
              <input
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                className="mt-1 block h-10 w-full rounded-md border bg-background px-3"
              />
            </label>
            <label className="text-sm">
              إلى تاريخ
              <input
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="mt-1 block h-10 w-full rounded-md border bg-background px-3"
              />
            </label>
            <label className="text-sm">
              الموظف
              <select
                value={employee}
                onChange={(e) => setEmployee(e.target.value)}
                className="mt-1 block h-10 w-full rounded-md border bg-background px-3"
              >
                <option value="all">كل الموظفين</option>
                {data?.employeeOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              تصنيف الفواتير
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 block h-10 w-full rounded-md border bg-background px-3"
              >
                <option value="all">كل التصنيفات</option>
                {categories.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <p className="text-xs text-muted-foreground md:col-span-4">
              فلتر التصنيف يغيّر تفاصيل الفواتير والحركات المعروضة فقط. رصيد
              الصندوق العام لا يتغير بالموظف أو التصنيف.
            </p>
          </div>
          {!validRange && (
            <p role="alert" className="text-destructive">
              تاريخ البداية يجب ألا يتجاوز تاريخ النهاية.
            </p>
          )}
          {isError && (
            <p
              role="alert"
              className="rounded-md border border-destructive p-4 text-destructive"
            >
              تعذر تحميل التقرير. حاول تحديث الصفحة.
            </p>
          )}
          {isLoading && <p role="status">جارٍ تحميل التقرير...</p>}
          {data && validRange && (
            <>
              <section className="space-y-3">
                <h2 className="text-xl font-semibold">
                  كيف تكوّن رصيد الصندوق؟
                </h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  <StatsCard
                    title="الرصيد الافتتاحي"
                    value={amount(data.opening)}
                    description="قبل بداية الفترة"
                    icon={BoxIcon}
                  />
                  <StatsCard
                    title="القبض"
                    value={amount(data.receipts)}
                    description={period}
                    icon={ArrowDown}
                  />
                  <StatsCard
                    title="الدفع"
                    value={amount(data.payments)}
                    description={period}
                    icon={ArrowUp}
                  />
                  <StatsCard
                    title="صافي الحركة"
                    value={amount(data.net)}
                    description="القبض − الدفع"
                    icon={Wallet}
                  />
                  <StatsCard
                    title="الرصيد الختامي"
                    value={amount(data.closing)}
                    description={`حتى ${to}`}
                    icon={BoxIcon}
                  />
                </div>
                {data.openingUnverified && (
                  <p className="rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100">
                    يتضمن الرصيد الافتتاحي مبلغ {amount(data.legacyOpening)} من
                    سجلات dailyBalance القديمة غير المؤرخة. موقعه الزمني بالنسبة
                    للحركات غير مؤكد؛ يُرجى التحقق منه قبل اعتماد رصيد تاريخي.
                  </p>
                )}
              </section>
              <section className="rounded-lg border p-4">
                <h2 className="text-lg font-semibold">
                  تفسير الفرق بين الفواتير والصندوق
                </h2>
                <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                  <p>
                    صافي حركات {employee === "all" ? "كل الموظفين" : employee}:{" "}
                    <strong>{amount(data.selectedNet)}</strong>
                  </p>
                  <p>
                    الفواتير المصنفة:{" "}
                    <strong>{amount(data.categorizedTotal)}</strong>
                  </p>
                  <p>
                    فرق الحركات غير المصنفة:{" "}
                    <strong>{amount(data.unclassifiedNet)}</strong>
                  </p>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  صافي الحركات = الفواتير المصنفة + الحركات غير المصنفة. يشمل
                  الفرق القبض والدفع اليدويين وسجلات الموردين والعمليات القديمة؛
                  فلتر التصنيف لا يغيّر هذه المقارنة.
                </p>
              </section>
              <section className="space-y-3">
                <h2 className="text-xl font-semibold">الفواتير حسب التصنيف</h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {shownCategories.map((item) => (
                    <div key={item.key} className="rounded-lg border p-4">
                      <p className="text-sm text-muted-foreground">
                        {item.label}
                      </p>
                      <p className="mt-2 text-2xl font-bold">
                        {amount(data.categoryTotals[item.key])}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
              <div className="flex flex-wrap justify-end gap-2">
                <button
                  className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
                  onClick={() =>
                    exportCsv(
                      `bill-cash-movements-${from}-${to}.csv`,
                      [
                        "التاريخ",
                        "الموظف",
                        "النوع",
                        "المصدر",
                        "الوصف",
                        "المبلغ",
                      ],
                      data.movements.map((m) => [
                        m.date,
                        m.employee,
                        m.type,
                        m.source,
                        m.description,
                        m.amount,
                      ]),
                    )
                  }
                >
                  <Download className="h-4 w-4" /> تنزيل الحركات CSV
                </button>
                <button
                  className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
                  onClick={() =>
                    exportCsv(
                      `bill-cash-employees-${from}-${to}.csv`,
                      [
                        "الموظف",
                        ...shownCategories.map((c) => c.label),
                        "الفواتير المصنفة",
                        "صافي كل الحركات",
                        "كل الحركات",
                      ],
                      data.byEmployee.map((row) => [
                        row.employee,
                        ...shownCategories.map((c) => row[c.key]),
                        row.total,
                        row.cashNet,
                        row.count,
                      ]),
                    )
                  }
                >
                  <Download className="h-4 w-4" /> تنزيل الموظفين CSV
                </button>
              </div>
              <DataTable
                title="الفواتير والصندوق حسب الموظف"
                description="كل موظف يظهر مرة واحدة؛ إجمالي الفواتير وصافي الصندوق مقياسان مختلفان."
                columns={employeeColumns}
                data={data.byEmployee}
                emptyMessage="لا توجد حركات لهذه الفترة."
              />
              <DataTable
                title="حركات الصندوق"
                description={
                  category === "all"
                    ? "جميع الحركات في الفترة"
                    : "حركات التصنيف المختار؛ ملخص الرصيد أعلاه يشمل جميع الحركات"
                }
                columns={movementColumns}
                data={data.movements}
                defaultSort={{ key: "date", direction: "desc" }}
                emptyMessage="لا توجد حركات تطابق الفلاتر."
              />
            </>
          )}
        </div>
      </DashboardLayout>
      <AddBalanceForm
        mahal
        cashReport
        payOrInv={payOrInv}
        isOpen={payIsOpen}
        onClose={() => setPayIsOpen(false)}
        onSubmit={() => {
          setPayIsOpen(false);
          void queryClient.invalidateQueries({
            queryKey: ["bill-cash-report"],
          });
        }}
      />
    </>
  );
}
