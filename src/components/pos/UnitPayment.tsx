import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Input } from "../ui/input";

export const warning =
  "تعذّر تأكيد التحويل. تحقّق من سجل الشركة والصندوق قبل إعادة المحاولة.";
export function useUnitPayment(value: string) {
  const cache = useQueryClient();
  const [method, setMethod] = useState<"cash" | "debt" | null>(null);
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const debt = method === "debt";
  const label = debt ? "القيمة المطلوبة" : "القيمة المقبوضة";
  const reset = () => {
    setMethod(null);
    setAmount("");
    setName("");
  };
  function validate() {
    const message = !method
      ? "اختر طريقة الدفع"
      : !Number.isFinite(Number(amount)) || Number(amount) <= 0
        ? "أدخل مبلغًا موجبًا"
        : debt && !name.trim()
          ? "أدخل اسم المدين"
          : "";
    if (message) toast.error(message);
    return !message;
  }
  function refresh() {
    for (const key of debt
      ? ["unitDebt"]
      : ["dailyBalance-table", "todayBalance-table", "bill-category-totals"])
      void cache.invalidateQueries({ queryKey: [key] });
  }
  return {
    reset,
    validate,
    refresh,
    payload: {
      paymentMethod: method,
      amountPaid: Number(amount),
      debtor: debt ? name.trim() : "",
    },
    fields: (
      <div className="space-y-3 text-sm">
        <fieldset>
          <legend className="mb-2 font-medium">طريقة الدفع *</legend>
          <div className="grid grid-cols-2 gap-3">
            {(["cash", "debt"] as const).map((m) => (
              <label
                key={m}
                className="flex items-center gap-2 rounded-md border p-3 cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5"
              >
                <input
                  type="radio"
                  name="unitPayment"
                  required
                  checked={method === m}
                  onChange={() => setMethod(m)}
                />
                {m === "cash" ? "نقدي" : "دين"}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block">
          {label} *
          <Input
            className="mt-2"
            dir="ltr"
            type="number"
            step="any"
            min="0"
            required
            placeholder={
              Number(value) > 0
                ? String(Math.round((Number(value) * 11) / 10))
                : ""
            }
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
        {debt && (
          <label className="block">
            اسم المدين *
            <Input
              className="mt-2"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
        )}
      </div>
    ),
    review: (
      <div className="rounded-md bg-muted p-3 text-sm">
        {debt ? "دين" : "نقدي"} · {label}: {amount}
        {debt && <p>اسم المدين: {name}</p>}
      </div>
    ),
  };
}
