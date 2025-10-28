import React from "react";
import DialogTemplate from "../DialogTemplate";
import DetailLoadingState from "../../UI/DetailLoadingState";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { safeGet, safePost } from "../../../utils/api";
import toast from "react-hot-toast";

type Props = { id: string | number };

const LinkingCustomer = React.forwardRef<HTMLDialogElement, Props>(({ id }, ref) => {
  const [customers, setCustomers] = React.useState<any[] | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm();

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        // اضبط المسار حسب الـ backend (مثال: warehouses/{id}/unlinked-customers)
        const { data, error } = await safeGet(`warehouses/${id}/unlinked-customers`);
        if (error) throw new Error(error.message || "فشل جلب الزبائن");
        if (!mounted) return;
        const list = data?.unlinked_customers ?? data?.data ?? data ?? [];
        setCustomers(Array.isArray(list) ? list : []);
      } catch (e: any) {
        if (!mounted) return;
        setCustomers([]);
        setError(e?.message || "حدث خطأ");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  const mutation = useMutation({
    mutationFn: async (payload: { warehouse_id: string | number; customers_id: (string | number)[] }) => {
      // اضبط المسار إذا كان مختلفاً: warehouses/link-to-customer
      const { data, error } = await safePost(`warehouses/${id}/link-to-customer`, payload);
      if (error) throw new Error(error.message || "خطأ أثناء ربط الزبائن");
      return data;
    },
    onSuccess: (res: any) => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["warehouse-customers", id] });
      queryClient.invalidateQueries({ queryKey: ["unlinked-customers", id] });
      toast.success(res?.message || "تم ربط الزبائن بنجاح");
      ref?.current?.close();
    },
    onError: (err: any) => {
      toast.error(err?.message || "فشل ربط الزبائن");
    },
  });

  const onSubmit = (data: any) => {
    const selected = Object.entries(data.customers || {})
      .filter(([_, val]) => Boolean(val))
      .map(([k]) => k);
    if (selected.length === 0) {
      toast.error("اختر زبونًا واحدًا على الأقل");
      return;
    }
    mutation.mutate({ warehouse_id: id, customers_id: selected });
  };

  return (
    <DialogTemplate ref={ref}>
      <h1 className="text-2xl font-semibold mb-4">ربط زبون بالمستودع</h1>
      <h2 className="text-md font-medium mb-2 text-gray-400">اختر زبائن لربطهم بالمستودع الحالي:</h2>

      {loading && <DetailLoadingState />}

      {!loading && error && <div className="text-red-500">{error}</div>}

      {!loading && customers && (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="w-full min-h-48 rounded border border-gray-500">
            {customers.map((c: any) => (
              <div key={c.id} className="w-full h-10 flex justify-between border-b border-gray-500 p-2 items-center">
                <div>
                  <div className="font-medium">{c["الاسم"] ?? c.name}</div>
                  <div className="text-sm text-gray-600">{c["العنوان"] ?? c.address}</div>
                </div>
                <input type="checkbox" {...register(`customers.${c.id}`)} />
              </div>
            ))}
          </div>

          <div className="w-full flex justify-end p-2">
            <button className="rounded p-2 w-fit bg-blue-400 text-white" type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "جاري الربط..." : "ربط الزبائن"}
            </button>
          </div>
        </form>
      )}
    </DialogTemplate>
  );
});

export default LinkingCustomer;