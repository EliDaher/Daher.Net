import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { RefreshCw } from "lucide-react";
import apiClient from "@/lib/axios";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

type Account = { id: string; name: string; phone: string };
type Pending = { accountId: string; recipient: string; kind: "prepaid" | "postpaid"; value: number; idempotency_key: string };
type Review = { kind?: string; recipient?: string; units?: number; currency?: string; amount?: string; commission?: string; total?: string; details?: { invoice?: string } };
type RechargeResponse = { success?: boolean; data?: { stage?: string; review?: Review; details?: { invoice?: string } }; error?: string; message?: string; unknown?: boolean };
const STORAGE_KEY = "mtn-pending-recharge";

function readPending(): Pending | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) as Pending : null;
  } catch { return null; }
}

export default function MtnChargeContent({ onClose }: { onClose: () => void }) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [accountId, setAccountId] = useState("");
  const [recipient, setRecipient] = useState("");
  const [kind, setKind] = useState<"prepaid" | "postpaid">("prepaid");
  const [value, setValue] = useState("");
  const [balance, setBalance] = useState<string | null>(null);
  const [balanceError, setBalanceError] = useState(false);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"form" | "confirm" | "unknown" | "result">(readPending() ? "unknown" : "form");
  const [pending, setPending] = useState<Pending | null>(readPending);
  const [result, setResult] = useState<Review | null>(null);
  const balanceRequest = useRef(0);
  const submitting = useRef(false);
  const selectedAccount = accounts.find((item) => item.id === accountId);

  useEffect(() => {
    let active = true;
    apiClient.get<{ data: Account[] }>("/api/mtn/accounts").then(({ data }) => {
      if (active) setAccounts(data.data || []);
    }).catch(() => { if (active) toast.error("تعذر جلب حسابات MTN Cash"); });
    return () => { active = false; };
  }, []);

  const fetchBalance = async (id: string) => {
    const requestId = ++balanceRequest.current;
    setBalance(null); setBalanceError(false); setBalanceLoading(true);
    try {
      const { data } = await apiClient.get<{ success: boolean; data?: { balance: string; currency: string } }>("/api/mtn/balance", { params: { accountId: id } });
      if (requestId === balanceRequest.current) setBalance(data.success ? `${data.data?.balance} ${data.data?.currency || "SYP"}` : null);
    } catch {
      if (requestId === balanceRequest.current) setBalanceError(true);
    } finally {
      if (requestId === balanceRequest.current) setBalanceLoading(false);
    }
  };

  useEffect(() => {
    if (accountId) void fetchBalance(accountId);
    else { ++balanceRequest.current; setBalance(null); }
    return () => { ++balanceRequest.current; };
  }, [accountId]);

  const valid = () => {
    if (!selectedAccount) { toast.error("يرجى اختيار حساب MTN Cash"); return false; }
    if (!/^09\d{8}$/.test(recipient.trim())) { toast.error("يرجى إدخال رقم موبايل صحيح"); return false; }
    const amount = Number(value);
    if (!value.trim() || !Number.isFinite(amount) || amount <= 0 ||
      (kind === "prepaid" && (!Number.isInteger(amount) || amount < 10 || amount > 20000 || amount % 10 !== 0))) {
      toast.error(kind === "prepaid" ? "الوحدات يجب أن تكون من 10 إلى 20000 وبمضاعفات 10" : "يرجى إدخال مبلغ صحيح");
      return false;
    }
    return true;
  };

  const execute = async (request: Pending) => {
    if (submitting.current) return;
    submitting.current = true; setLoading(true);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(request));
    setPending(request);
    try {
      const { data } = await apiClient.post<RechargeResponse>("/api/mtn/recharge", request, { timeout: 30000 });
      if (data.data?.stage === "done" && data.success) {
        sessionStorage.removeItem(STORAGE_KEY); setPending(null);
        setResult({ ...data.data.review, details: data.data.review?.details || data.data.details }); setStep("result");
        toast.success("تم شحن MTN بنجاح");
        void fetchBalance(request.accountId);
      } else if (data.data?.stage === "rejected") {
        sessionStorage.removeItem(STORAGE_KEY); setPending(null); setStep("confirm");
        toast.error(data.error || data.message || "رفض مزود الخدمة العملية");
      } else { setStep("unknown"); toast.warning("نتيجة العملية غير معروفة؛ أعد الطلب نفسه للتحقق"); }
    } catch (error) {
      const data = axios.isAxiosError(error) ? error.response?.data as RechargeResponse | undefined : undefined;
      if (!data || data.unknown || data.data?.stage === "unknown" || (axios.isAxiosError(error) && error.response?.status >= 500)) {
        setStep("unknown"); toast.warning("نتيجة العملية غير معروفة؛ أعد الطلب نفسه للتحقق");
      } else {
        sessionStorage.removeItem(STORAGE_KEY); setPending(null); setStep("confirm");
        toast.error(data.error || data.message || "فشل طلب الشحن");
      }
    } finally { submitting.current = false; setLoading(false); }
  };

  return <div dir="rtl" className="space-y-5 py-2">
    {step === "form" && <>
      <div className="space-y-2">
        <Label>حساب MTN Cash المصدر</Label>
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <Select value={accountId} onValueChange={setAccountId}>
              <SelectTrigger><SelectValue placeholder="اختر حساب MTN Cash" /></SelectTrigger>
              <SelectContent>{accounts.map((item) => <SelectItem key={item.id} value={item.id}>{item.name} - {item.phone}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="flex shrink-0 items-center gap-1 rounded-md border px-2 py-2">
            {balanceLoading ? <span className="text-xs text-muted-foreground">جارٍ التحميل...</span>
              : balanceError ? <span className="text-xs text-red-500">خطأ في الرصيد</span>
              : balance !== null ? <span className="text-sm font-semibold text-green-600" dir="ltr">{balance}</span>
              : <span className="text-xs text-muted-foreground">—</span>}
            <Button type="button" size="icon" variant="ghost" className="h-6 w-6"
              disabled={!accountId || balanceLoading} onClick={() => void fetchBalance(accountId)} title="تحديث الرصيد">
              <RefreshCw className={`h-3.5 w-3.5 ${balanceLoading ? "animate-spin" : ""}`} />
            </Button>
          </div>
        </div>
        {!accounts.length && <p className="text-xs text-muted-foreground">لا توجد حسابات MTN مهيأة</p>}
      </div>
      <div className="space-y-2"><Label>رقم الموبايل المراد شحنه</Label><Input dir="ltr" inputMode="numeric" placeholder="09xxxxxxxx" value={recipient} onChange={(e) => setRecipient(e.target.value)} /></div>
      <div className="space-y-2"><Label>نوع الخط</Label><Select value={kind} onValueChange={(v: "prepaid" | "postpaid") => { setKind(v); setValue(""); }}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="prepaid">مسبق الدفع</SelectItem><SelectItem value="postpaid">لاحق الدفع</SelectItem></SelectContent></Select></div>
      <div className="space-y-2"><Label>{kind === "prepaid" ? "عدد الوحدات" : "المبلغ بالليرة السورية"}</Label><Input dir="ltr" type="number" min={kind === "prepaid" ? 10 : 0} max={kind === "prepaid" ? 20000 : undefined} step={kind === "prepaid" ? 10 : "any"} value={value} onChange={(e) => setValue(e.target.value)} /></div>
      <Button className="w-full" disabled={!accounts.length} onClick={() => { if (valid()) setStep("confirm"); }}>متابعة الشحن</Button>
    </>}
    {step === "confirm" && <><h3 className="font-semibold">تأكيد عملية الشحن</h3><div className="space-y-2 rounded-lg border p-4 text-sm"><p>الحساب المصدر: {selectedAccount?.name} ({selectedAccount?.phone})</p><p>رقم المستفيد: {recipient}</p><p>نوع الخط: {kind === "prepaid" ? "مسبق الدفع" : "لاحق الدفع"}</p><p>{kind === "prepaid" ? "الوحدات" : "المبلغ"}: {value}</p>{balance && <p>الرصيد الحالي: {balance}</p>}</div><div className="flex gap-2"><Button variant="outline" className="flex-1" disabled={loading} onClick={() => setStep("form")}>رجوع</Button><Button className="flex-1" disabled={loading} onClick={() => { if (valid()) void execute({ accountId, recipient: recipient.trim(), kind, value: Number(value), idempotency_key: crypto.randomUUID() }); }}>{loading ? "جارٍ التنفيذ..." : "تأكيد الشحن"}</Button></div></>}
    {step === "unknown" && <><h3 className="font-semibold text-amber-600">نتيجة العملية غير معروفة</h3><p className="text-sm">قد تكون العملية نُفذت بالفعل. أعد الطلب نفسه للتحقق من النتيجة.</p><div className="rounded-lg border p-3 text-sm"><p>رقم المستفيد: {pending?.recipient}</p><p>نوع الخط: {pending?.kind}</p><p>القيمة: {pending?.value}</p></div><Button className="w-full" disabled={loading || !pending} onClick={() => pending && void execute(pending)}>{loading ? "جارٍ التحقق..." : "إعادة الطلب نفسه للتحقق"}</Button><Button variant="outline" className="w-full" onClick={onClose}>إغلاق والمتابعة لاحقًا</Button></>}
    {step === "result" && <><h3 className="font-semibold text-green-600">تم الشحن بنجاح</h3><div className="space-y-2 rounded-lg border p-4 text-sm"><p>المستفيد: {result?.recipient}</p><p>النوع: {result?.kind}</p>{result?.units != null && <p>الوحدات: {result.units}</p>}<p>المبلغ: {result?.amount ?? "-"} {result?.currency || "SYP"}</p><p>العمولة: {result?.commission ?? "-"}</p><p>الإجمالي: {result?.total ?? "-"}</p>{result?.details?.invoice && <p>رقم الفاتورة: {result.details.invoice}</p>}</div><Button className="w-full" onClick={onClose}>إغلاق</Button></>}
  </div>;
}
