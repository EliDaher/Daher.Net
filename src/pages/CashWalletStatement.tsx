import { useEffect, useMemo, useRef, useState } from "react";
import apiClient from "@/lib/axios";
import { SYRIATEL_CASH_ACCOUNTS } from "@/lib/syriatelCashAccounts";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Provider = "syriatel" | "mtn";
type Account = { id: string; name: string; phone: string };
type Row = { key: string; date: string; recipient: string; amount: string; commission?: string; total?: string; currency: string; details: string; transactionNo?: string };
type SyriatelItem = { transaction_no?: string; date?: string; from?: string; to?: string; amount?: string };
type MtnItem = { type?: string; direction?: string; amount?: string; commission?: string; total?: string; currency?: string; details?: Record<string, unknown>; status?: string; datetime?: string };
type MtnHistory = { transactions: MtnItem[]; has_more: boolean; next_offset: number | null };

const syriatelAccounts: Account[] = SYRIATEL_CASH_ACCOUNTS.map(({ id, name, gsm }) => ({ id, name, phone: gsm }));

function formatDetails(details?: Record<string, unknown>): string {
  if (!details) return "—";
  return Object.entries(details).filter(([, value]) => value != null && value !== "")
    .map(([key, value]) => `${key}: ${String(value)}`).join(" · ") || "—";
}

function amountNumber(value: string): number {
  const number = Number(value.replace(/,/g, ""));
  return Number.isFinite(number) ? number : 0;
}

function errorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    if (response?.data?.message) return response.data.message;
  }
  return "تعذر جلب البيانات من مزود الخدمة. حاول مرة أخرى.";
}

export default function CashWalletStatement() {
  const [provider, setProvider] = useState<Provider>("syriatel");
  const [accountId, setAccountId] = useState("");
  const [mtnAccounts, setMtnAccounts] = useState<Account[]>([]);
  const [accountsError, setAccountsError] = useState("");
  const [balance, setBalance] = useState<string | null>(null);
  const [balanceError, setBalanceError] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [historyError, setHistoryError] = useState("");
  const [loading, setLoading] = useState(false);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [nextOffset, setNextOffset] = useState<number | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const requestVersion = useRef(0);
  const accounts = provider === "syriatel" ? syriatelAccounts : mtnAccounts;
  const account = accounts.find((item) => item.id === accountId);
  const loadedTotal = useMemo(() => rows.reduce((sum, row) => sum + amountNumber(row.amount), 0), [rows]);

  useEffect(() => {
    let active = true;
    apiClient.get<{ data: Account[] }>("/api/mtn/accounts").then(({ data }) => {
      if (active) setMtnAccounts(data.data || []);
    }).catch((error: unknown) => { if (active) setAccountsError(errorMessage(error)); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const version = ++requestVersion.current;
    setRows([]); setBalance(null); setBalanceError(""); setHistoryError("");
    setNextOffset(null); setHasMore(false);
    setLoading(false); setBalanceLoading(false);
    if (!account) return;

    setBalanceLoading(true);
    const balancePath = provider === "syriatel" ? "/api/syriatel/balance" : "/api/mtn/balance";
    const balanceParams = provider === "syriatel" ? { gsm: account.phone } : { accountId };
    apiClient.get<{ data: { balance: string; currency?: string } }>(balancePath, { params: balanceParams })
      .then(({ data }) => { if (version === requestVersion.current) setBalance(`${data.data.balance} ${data.data.currency || "SYP"}`); })
      .catch((error: unknown) => { if (version === requestVersion.current) setBalanceError(errorMessage(error)); })
      .finally(() => { if (version === requestVersion.current) setBalanceLoading(false); });

    setLoading(true);
    if (provider === "syriatel") {
      apiClient.get<{ data: { items: SyriatelItem[] } }>("/api/syriatel/outgoing-history", { params: { gsm: account.phone } })
        .then(({ data }) => { if (version === requestVersion.current) setRows((data.data.items || []).map((item, index) => ({
          key: `${item.transaction_no || item.date || index}-${index}`,
          date: item.date || "—", recipient: item.to || "—", amount: item.amount || "—",
          currency: "SYP", details: item.from ? `من: ${item.from}` : "—", transactionNo: item.transaction_no,
        }))); })
        .catch((error: unknown) => { if (version === requestVersion.current) setHistoryError(errorMessage(error)); })
        .finally(() => { if (version === requestVersion.current) setLoading(false); });
    } else {
      apiClient.get<{ data: MtnHistory }>("/api/mtn/history", { params: { accountId, offset: 0 } })
        .then(({ data }) => {
          if (version !== requestVersion.current) return;
          setRows((data.data.transactions || []).filter((item) => item.direction === "outgoing" && item.status === "success").map((item, index) => ({
            key: `0-${index}`, date: item.datetime || "—", recipient: String(item.details?.target_phone || item.details?.merchant || "—"),
            amount: item.amount || "—", commission: item.commission, total: item.total, currency: item.currency || "SYP",
            details: formatDetails(item.details),
          })));
          setHasMore(data.data.has_more === true); setNextOffset(data.data.next_offset);
        })
        .catch((error: unknown) => { if (version === requestVersion.current) setHistoryError(errorMessage(error)); })
        .finally(() => { if (version === requestVersion.current) setLoading(false); });
    }
  }, [provider, accountId, account?.phone]);

  const loadMore = async () => {
    if (provider !== "mtn" || !account || !hasMore || nextOffset == null || loading) return;
    const version = requestVersion.current;
    const offset = nextOffset;
    setLoading(true); setHistoryError("");
    try {
      const { data } = await apiClient.get<{ data: MtnHistory }>("/api/mtn/history", { params: { accountId, offset } });
      if (version !== requestVersion.current) return;
      setRows((previous) => [...previous, ...(data.data.transactions || [])
        .filter((item) => item.direction === "outgoing" && item.status === "success")
        .map((item, index) => ({
          key: `${offset}-${index}`, date: item.datetime || "—", recipient: String(item.details?.target_phone || item.details?.merchant || "—"),
          amount: item.amount || "—", commission: item.commission, total: item.total, currency: item.currency || "SYP",
          details: formatDetails(item.details),
        }))]);
      setHasMore(data.data.has_more === true && data.data.next_offset != null && data.data.next_offset !== offset);
      setNextOffset(data.data.next_offset);
    } catch (error) {
      if (version === requestVersion.current) setHistoryError(errorMessage(error));
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  };

  return <DashboardLayout><div dir="rtl" className="space-y-6 p-4 md:p-6">
    <div><h1 className="text-2xl font-bold">بيان محافظ Cash</h1><p className="text-sm text-muted-foreground">الحركات الصادرة والرصيد الحالي للمحفظة المختارة</p></div>
    <Card><CardContent className="grid gap-4 pt-6 md:grid-cols-2">
      <div className="space-y-2"><label className="text-sm font-medium">شركة الاتصالات</label><Select value={provider} onValueChange={(value: Provider) => { setProvider(value); setAccountId(""); }}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="syriatel">سيريتل</SelectItem><SelectItem value="mtn">MTN</SelectItem></SelectContent></Select></div>
      <div className="space-y-2"><label className="text-sm font-medium">محفظة Cash</label><Select value={accountId} onValueChange={setAccountId}><SelectTrigger><SelectValue placeholder="اختر المحفظة" /></SelectTrigger><SelectContent>{accounts.map((item) => <SelectItem key={item.id} value={item.id}>{item.name} - {item.phone}</SelectItem>)}</SelectContent></Select>{provider === "mtn" && !accounts.length && <p className="text-xs text-muted-foreground">{accountsError || "لا توجد حسابات MTN مهيأة"}</p>}</div>
    </CardContent></Card>
    {account && <>
      <div className="grid gap-4 md:grid-cols-2">
        <Card><CardHeader><CardTitle className="text-base">الرصيد الحالي</CardTitle></CardHeader><CardContent className="text-xl font-semibold">{balanceLoading ? "جارٍ التحميل..." : balanceError || balance || "—"}</CardContent></Card>
        <Card><CardHeader><CardTitle className="text-base">مجموع مبالغ الحركات المعروضة</CardTitle></CardHeader><CardContent className="text-xl font-semibold">{loadedTotal.toLocaleString("en-US", { maximumFractionDigits: 2 })} SYP <span className="block text-xs font-normal text-muted-foreground">مجموع الصفحات المحمّلة فقط</span></CardContent></Card>
      </div>
      <Card><CardHeader><CardTitle>العمليات الصادرة</CardTitle></CardHeader><CardContent>
        <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-sm"><thead><tr className="border-b text-right text-muted-foreground"><th className="p-3">التاريخ</th><th className="p-3">المستفيد</th><th className="p-3">المبلغ</th><th className="p-3">العمولة</th><th className="p-3">الإجمالي</th><th className="p-3">رقم العملية</th><th className="p-3">التفاصيل</th></tr></thead><tbody>{rows.map((row) => <tr key={row.key} className="border-b align-top"><td className="p-3 whitespace-nowrap" dir="ltr">{row.date}</td><td className="p-3" dir="ltr">{row.recipient}</td><td className="p-3 whitespace-nowrap">{row.amount} {row.currency}</td><td className="p-3">{row.commission ?? "—"}</td><td className="p-3">{row.total ?? "—"}</td><td className="p-3">{row.transactionNo || "—"}</td><td className="p-3 max-w-xs break-words">{row.details}</td></tr>)}</tbody></table></div>
        {!rows.length && !loading && !historyError && <p className="py-8 text-center text-muted-foreground">لا توجد حركات صادرة لهذه المحفظة</p>}
        {historyError && <p className="py-4 text-sm text-destructive">{historyError}</p>}
        {loading && <p className="py-4 text-center text-muted-foreground">جارٍ تحميل الحركات...</p>}
        {hasMore && <div className="pt-4 text-center"><Button variant="outline" disabled={loading} onClick={() => void loadMore()}>تحميل المزيد</Button></div>}
      </CardContent></Card>
    </>}
  </div></DashboardLayout>;
}
