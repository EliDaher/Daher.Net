import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BoxIcon,
  CircleEllipsis,
  Droplets,
  Phone,
  Plus,
  Wifi,
  Zap,
} from "lucide-react";
import { DataTable } from "@/components/dashboard/DataTable";
import { StatsCard } from "@/components/dashboard/StatsCard";
import AddBalanceForm from "@/components/invoices/AddBalanceForm";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { billQueries, type BillCategoryTotals } from "@/services/balance";

const todayDate = () => new Date().toISOString().split("T")[0];

const categoryOptions = [
  { value: "all", label: "كل التصنيفات" },
  { value: "internetTotal", label: "إنترنت" },
  { value: "elecTotal", label: "كهرباء" },
  { value: "waterTotal", label: "مياه" },
  { value: "phoneTotal", label: "أرضي" },
  { value: "unitsTotal", label: "وحدات" },
  { value: "otherTotal", label: "أخرى" },
];

const emptyTotals: BillCategoryTotals & { total: number; unitsTotal:number } = {
  internetTotal: 0,
  elecTotal: 0,
  waterTotal: 0,
  phoneTotal: 0,
  unitsTotal:0,
  otherTotal: 0,
  total: 0,
};

function formatAmount(value: number) {
  return Number(value || 0).toLocaleString("en-EG", {
    minimumFractionDigits: 0,
  });
}

export default function BillBalance() {
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState(todayDate);
  const [employeeFilter, setEmployeeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [payIsOpen, setPayIsOpen] = useState(false);
  const [payOrInv, setPayOrInv] = useState("pay");
  const [showHistory, setShowHistory] = useState(false);
  const fresh = { gcTime: 0, staleTime: 0, refetchOnMount: "always" as const };
  const base = useQuery({
    ...fresh,
    queryKey: ["dailyBalance-table", "total"],
    queryFn: ({ signal }) => billQueries.historyTotal(signal),
  });
  const day = useQuery({
    ...fresh,
    queryKey: ["todayBalance-table", "summary", selectedDate],
    queryFn: ({ signal }) => billQueries.day(selectedDate, signal),
    enabled: !!selectedDate,
  });
  const bills = useQuery({
    ...fresh,
    queryKey: ["bill-category-totals", "daily", selectedDate],
    queryFn: ({ signal }) => billQueries.categories(selectedDate, signal),
    enabled: !!selectedDate,
  });
  const history = useQuery({
    ...fresh,
    queryKey: ["dailyBalance-table", "details"],
    queryFn: ({ signal }) => billQueries.history(signal),
    enabled: showHistory,
  });
  const ready = (q: {
    isSuccess: boolean;
    fetchStatus: string;
    isFetchedAfterMount: boolean;
  }) => q.isSuccess && q.fetchStatus === "idle" && q.isFetchedAfterMount;
  const totalBalance = (base.data ?? 0) + (day.data?.total ?? 0);
  const todayBalance = day.data?.employeesTotal ?? 0;
  const balanceByEmployee = ready(day) ? day.data.byEmployee : [];
  const categoryReportLoading = !ready(bills);
  const employeeOptions = [
    "all",
    ...Array.from(
      new Set(
        [...(day.data?.byEmployee ?? []), ...(bills.data ?? [])].map(
          (r) => r.employee,
        ),
      ),
    ).sort(),
  ];
  const { categoryTotals, categoryByEmployee, categoryByType } = useMemo(() => {
    const categoryTotals = { ...emptyTotals };
    const options = categoryOptions.slice(1);
    const categoryByEmployee = (bills.data ?? [])
      .filter((r) => employeeFilter === "all" || r.employee === employeeFilter)
      .map((r) => {
        const row = { ...r, unitsTotal: r.unitsTotal ?? 0 };
        for (const opt of options) {
          const key = opt.value as keyof BillCategoryTotals;
          if (categoryFilter !== "all" && key !== categoryFilter) row[key] = 0;
          categoryTotals[key] += row[key];
          categoryTotals.total += row[key];
        }
        if (categoryFilter !== "all")
          row.total = row[categoryFilter as keyof BillCategoryTotals];
        return row;
      });
    const categoryByType = options
      .filter((c) => categoryFilter === "all" || categoryFilter === c.value)
      .map((c) => ({
        label: c.label,
        total: categoryTotals[c.value as keyof BillCategoryTotals],
      }));
    return { categoryTotals, categoryByEmployee, categoryByType };
  }, [bills.data, employeeFilter, categoryFilter]);
  const balanceColumns = [
    { key: "total", label: "الكمية", sortable: true },
    { key: "date", label: "الوقت", sortable: true },
  ];

  const balanceByEmployeeColumns = [
    { key: "employee", label: "الموظف", sortable: true },
    { key: "total", label: "الكمية", sortable: true },
  ];

  const categoryEmployeeColumns = [
    { key: "employee", label: "الموظف", sortable: true },
    { key: "internetTotal", label: "إنترنت", sortable: true },
    { key: "elecTotal", label: "كهرباء", sortable: true },
    { key: "waterTotal", label: "مياه", sortable: true },
    { key: "phoneTotal", label: "أرضي", sortable: true },
    { key: "unitsTotal", label: "وحدات", sortable: true },
    { key: "otherTotal", label: "أخرى", sortable: true },
    { key: "total", label: "المجموع", sortable: true },
  ];

  const categoryColumns = [
    { key: "label", label: "التصنيف", sortable: true },
    { key: "total", label: "المجموع", sortable: true },
  ];

  const closePayModal = () => setPayIsOpen(false);
  const openAddBalanceForm = () => setPayIsOpen(true);

  const handlePayFormSubmit = () => {
    closePayModal();
    void queryClient.invalidateQueries({ queryKey: ["dailyBalance-table"] });
    void queryClient.invalidateQueries({ queryKey: ["todayBalance-table"] });
    void queryClient.invalidateQueries({ queryKey: ["bill-category-totals"] });
  };
  const failure = (label: string, retry: () => unknown) => (
    <p role="alert" className="text-destructive">
      تعذر تحميل {label}{" "}
      <button className="underline" onClick={() => retry()}>
        إعادة المحاولة
      </button>
    </p>
  );
  return (
    <>
      <DashboardLayout>
        <div dir="rtl" className="space-y-6">
          {base.isError && failure("رصيد المحل", base.refetch)}
          {day.isError && failure("صناديق اليوم", day.refetch)}
          {bills.isError && failure("الفواتير", bills.refetch)}
          {!selectedDate && <p>اختر تاريخًا لعرض التقرير</p>}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            <div className="flex flex-col">
              <StatsCard
                title="رصيد المحل الكامل"
                loading={!ready(base) || !ready(day)}
                value={formatAmount(totalBalance)}
                description=""
                icon={BoxIcon}
                className="rounded-b-none"
              />
              <div className="flex w-full">
                <button
                  onClick={() => {
                    setPayOrInv("pay");
                    openAddBalanceForm();
                  }}
                  className="w-1/2 rounded-br bg-primary-500 p-2 text-white hover:bg-primary-600"
                >
                  قبض
                </button>
                <button
                  onClick={() => {
                    setPayOrInv("inv");
                    openAddBalanceForm();
                  }}
                  className="w-1/2 rounded-bl bg-red-500 p-2 text-white hover:bg-red-600"
                >
                  دفع
                </button>
              </div>
            </div>

            <StatsCard
              title="صناديق اليوم"
              loading={!ready(day)}
              value={formatAmount(todayBalance)}
              description={selectedDate}
              icon={Plus}
            />
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div className="space-y-2">
              <label className="block text-sm font-medium">التاريخ</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(event) => {
                  setSelectedDate(event.target.value);
                  setEmployeeFilter("all");
                }}
                className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">الموظف</label>
              <select
                value={employeeFilter}
                onChange={(event) => setEmployeeFilter(event.target.value)}
                className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {employeeOptions.map((employee) => (
                  <option key={employee} value={employee}>
                    {employee === "all" ? "كل الموظفين" : employee}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium">التصنيف</label>
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {categoryOptions.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <StatsCard
              title="إنترنت"
              value={formatAmount(categoryTotals.internetTotal)}
              description={selectedDate}
              icon={Wifi}
              loading={categoryReportLoading}
            />
            <StatsCard
              title="كهرباء"
              value={formatAmount(categoryTotals.elecTotal)}
              description={selectedDate}
              icon={Zap}
              loading={categoryReportLoading}
            />
            <StatsCard
              title="مياه"
              value={formatAmount(categoryTotals.waterTotal)}
              description={selectedDate}
              icon={Droplets}
              loading={categoryReportLoading}
            />
            <StatsCard
              title="أرضي"
              value={formatAmount(categoryTotals.phoneTotal)}
              description={selectedDate}
              icon={Phone}
              loading={categoryReportLoading}
            />
            <StatsCard
              title="وحدات" value={formatAmount(categoryTotals.unitsTotal)} description={selectedDate} icon={Phone} loading={categoryReportLoading} />
            <StatsCard
              title="أخرى"
              value={formatAmount(categoryTotals.otherTotal)}
              description={selectedDate}
              icon={CircleEllipsis}
              loading={categoryReportLoading}
            />
          </div>

          <DataTable
            title="إجماليات الفواتير حسب الموظف"
            description={
              categoryReportLoading
                ? ""
                : `المجموع ${formatAmount(categoryTotals.total)}`
            }
            columns={categoryEmployeeColumns}
            data={categoryByEmployee}
            isLoading={categoryReportLoading}
          />

          <DataTable
            title="إجماليات الفواتير حسب التصنيف"
            description=""
            columns={categoryColumns}
            data={categoryByType}
            isLoading={categoryReportLoading}
          />

          <button
            type="button"
            aria-expanded={showHistory}
            className="rounded-md border px-4 py-2 hover:bg-muted"
            onClick={() => setShowHistory((v) => !v)}
          >
            {showHistory ? "إخفاء سجل الأرصدة" : "عرض سجل الأرصدة"}
          </button>
          {showHistory &&
            (history.isError ? (
              failure("سجل الأرصدة", history.refetch)
            ) : (
              <DataTable
                title="سجل الأرصدة"
                columns={balanceColumns}
                isLoading={!ready(history)}
                data={ready(history) ? history.data : []}
                emptyMessage="لا توجد أرصدة مسجلة"
              />
            ))}
          <DataTable
            searchable={false}
            title="صناديق الموظفين"
            description=""
            columns={balanceByEmployeeColumns}
            isLoading={!ready(day)}
            data={balanceByEmployee}
          />
        </div>
      </DashboardLayout>

      {payIsOpen && (
        <AddBalanceForm
          mahal={true}
          payOrInv={payOrInv}
          isOpen={payIsOpen}
          onClose={closePayModal}
          onSubmit={handlePayFormSubmit}
        />
      )}
    </>
  );
}
