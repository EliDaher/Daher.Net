import { useState } from "react";
import { Banknote, RefreshCw, Wallet, ReceiptText } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DataTable } from "@/components/dashboard/DataTable";
import { StatsCard } from "@/components/dashboard/StatsCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import apiClient from "@/lib/axios";
import axios from "axios";

type Debt = {
  id: string;
  employee: string;
  debtor: string;
  createdAt: string;
  recipient: string;
  amount: number;
  value: number;
  kind: string;
  provider: string;
};
const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 10 });
export default function UnitDebt() {
  const [employee, setEmployee] = useState("");
  const query = useQuery({
    queryKey: ["unitDebt"],
    queryFn: async ({ signal }) =>
      (await apiClient.get<Debt[]>("/api/unitDebt", { signal })).data,
    retry: false,
  });
  const [selected, setSelected] = useState<Debt | null>(null);
  const cache = useQueryClient();
  const pay = useMutation({
    mutationFn: async (id: string) =>
      apiClient.post("/api/unitDebt/pay", { id }),
    retry: false,
    onSuccess: (_, id) => {
      cache.setQueryData<Debt[]>(["unitDebt"], (old) =>
        old?.filter((d) => d.id !== id),
      );
      toast.success("تم تسجيل السداد في صندوقك");
    },
    onError: (err) =>
      toast.error(
        (axios.isAxiosError(err) && err.response?.data?.message) ||
          "تعذّر تأكيد السداد. تحقّق من الصندوق قبل إعادة المحاولة.",
      ),
    onSettled: () => {
      setSelected(null);
      for (const key of [
        "unitDebt",
        "bill-category-totals",
        "dailyBalance-table",
        "todayBalance-table",
      ])
        void cache.invalidateQueries({ queryKey: [key] });
    },
  });
  const debts = query.data || [];
  const names = [
    ...new Set([...debts.map((d) => d.employee), employee].filter(Boolean)),
  ].sort();
  const rows = debts
    .filter((d) => !employee || d.employee === employee)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return (
    <DashboardLayout>
      <section dir="rtl" className="space-y-5">
        <header className="flex flex-wrap gap-3 items-center">
          <h1 className="text-2xl font-bold me-auto">ديون الوحدات</h1>
          <Select
            dir="rtl"
            value={employee ? "user:" + employee : "all"}
            onValueChange={(value) =>
              setEmployee(value === "all" ? "" : value.slice(5))
            }
          >
            <SelectTrigger aria-label="موظف الشحن" className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الموظفين</SelectItem>
              {names.map((name) => (
                <SelectItem key={name} value={"user:" + name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            loading={query.isFetching}
            onClick={() => query.refetch()}
          >
            {!query.isFetching && <RefreshCw />} تحديث
          </Button>
        </header>
        {query.isError ? (
          <p role="alert">
            {(axios.isAxiosError(query.error) &&
              query.error.response?.data?.message) ||
              "تعذر تحميل الديون"}
          </p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <StatsCard
                title="إجمالي المستحق"
                icon={Wallet}
                loading={query.isLoading}
                value={
                  format.format(rows.reduce((sum, d) => sum + d.amount, 0)) +
                  " ل.س"
                }
              />
              <StatsCard
                title="عدد الديون"
                icon={ReceiptText}
                loading={query.isLoading}
                value={rows.length}
              />
            </div>
            <DataTable
              title="الديون المستحقة"
              emptyMessage="لا توجد ديون مستحقة"
              isLoading={query.isLoading}
              data={rows}
              searchable={false}
              amountBold
              columns={[
                { key: "debtor", label: "اسم المدين", sortable: true },
                { key: "recipient", label: "رقم الموبايل" },
                {
                  key: "chargeDate",
                  label: "تاريخ الشحن",
                  accessor: (d) =>
                    new Date(d.createdAt).toLocaleString("ar-SY", {
                      timeZone: "Asia/Damascus",
                      dateStyle: "short",
                      timeStyle: "short",
                    }),
                },
                {
                  key: "provider",
                  label: "الشركة",
                  accessor: (d) => (d.provider === "mtn" ? "MTN" : "سيريتل"),
                },
                {
                  key: "kind",
                  label: "العملية",
                  accessor: (d) => (d.kind === "postpaid" ? "فاتورة" : "شحن"),
                },
                {
                  key: "value",
                  label: "قيمة التحويل",
                  sortable: true,
                  accessor: (d) => format.format(d.value),
                },
                {
                  key: "amount",
                  label: "المطلوب",
                  sortable: true,
                  accessor: (d) => format.format(d.amount) + " ل.س",
                },
                { key: "employee", label: "موظف الشحن", sortable: true },
              ]}
              actionsLabel="السداد"
              renderRowActions={(row) => (
                <Button
                  size="sm"
                  disabled={pay.isPending}
                  onClick={() => setSelected(row as Debt)}
                >
                  <Banknote />
                  دفع
                </Button>
              )}
            />
          </>
        )}
        <AlertDialog
          open={!!selected}
          onOpenChange={(open) => {
            if (!open && !pay.isPending) setSelected(null);
          }}
        >
          <AlertDialogContent dir="rtl" className="text-right">
            <AlertDialogTitle>تأكيد سداد الدين</AlertDialogTitle>
            <AlertDialogDescription>
              سيُضاف المبلغ كاملًا إلى صندوقك بتاريخ اليوم بتوقيت دمشق ويُحذف
              الدين من القائمة.
            </AlertDialogDescription>
            {selected && (
              <div className="rounded-lg bg-muted p-4">
                <strong>{selected.debtor}</strong> ·{" "}
                <bdi>{selected.recipient}</bdi>
                <p className="mt-2 text-xl font-bold text-primary">
                  {format.format(selected.amount)} ل.س
                </p>
              </div>
            )}
            <AlertDialogFooter className="gap-2">
              <AlertDialogCancel disabled={pay.isPending}>
                إلغاء
              </AlertDialogCancel>
              <Button
                loading={pay.isPending}
                onClick={() => selected && pay.mutate(selected.id)}
              >
                {pay.isPending ? "جارٍ التسجيل…" : "تأكيد استلام المبلغ"}
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </DashboardLayout>
  );
}
