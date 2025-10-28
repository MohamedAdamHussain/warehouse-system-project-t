import React from "react";
import DialogTemplate from "../DialogTemplate";
import { useUnlinkedSupplier } from "../../../hooks/warehouses/warehouse-supplier";
import DetailLoadingState from "../../UI/DetailLoadingState";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { safePost } from "../../../utils/api";
import toast from "react-hot-toast";

type Props = { id: string | number };

const LinkingSupplier = React.forwardRef<HTMLDialogElement, Props>(({ id }, ref) => {
  const { suppliers, loading, error } = useUnlinkedSupplier(id);
  const queryClient = useQueryClient();

  const { register, handleSubmit, reset } = useForm();

  const mutation = useMutation({
    mutationFn: async (payload: { warehouse_id: string | number; suppliers_id: (string | number)[] }) => {
      const { data, error } = await safePost(`warehouses/${id}/link-to-supplier`, payload);
      if (error) throw new Error(error.message || "خطأ أثناء ربط الموردين");
      return data;
    },
    onSuccess: (res: any) => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["warehouse-supplier", id] });
      queryClient.invalidateQueries({ queryKey: ["unlinked-supplier", id] });
      toast.success(res?.message || "تم ربط الموردين بنجاح");
      // optionally close dialog
      ref?.current?.close();
    },
    onError: (err: any) => {
      toast.error(err?.message || "فشل ربط الموردين");
    },
  });

  const onSubmit = (data: any) => {
    const selectedSuppliers: (string | number)[] = Object.entries(data.suppliers || {})
      .filter(([_, isSelected]) => Boolean(isSelected))
      .map(([supplierId]) => supplierId);
    if (selectedSuppliers.length === 0) {
      toast.error("اختر موردًا واحدًا على الأقل");
      return;
    }
    mutation.mutate({ warehouse_id: id, suppliers_id: selectedSuppliers });
  };

  return (
    <DialogTemplate ref={ref}>
      <h1 className="text-2xl font-semibold mb-4">ربط مورد جديد</h1>
      <h2 className="text-md font-medium mb-2 text-gray-400">
        اختر مورد لربطه بالمستودع الحالي:
      </h2>

      {loading && <DetailLoadingState />}

      {!loading && error && <div className="text-red-500">{String(error)}</div>}

      {!loading && suppliers && (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="w-full min-h-48 rounded border border-gray-500">
            {suppliers.map((supplier: any) => (
              <div
                className="w-full h-10 flex justify-between border-b border-gray-500 p-2 items-center"
                key={supplier.id}
              >
                <div>
                  <div className="font-medium">{supplier["الاسم"] ?? supplier.name}</div>
                  <div className="text-sm text-gray-600">{supplier["العنوان"] ?? supplier.address}</div>
                </div>
                <input type="checkbox" {...register(`suppliers.${supplier.id}`)} />
              </div>
            ))}
          </div>

          <div className="w-full flex justify-end p-2">
            <button
              className="rounded p-2 w-fit bg-blue-400 text-white"
              type="submit"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "جاري الربط..." : "ربط الموردين"}
            </button>
          </div>
        </form>
      )}
    </DialogTemplate>
  );
});

export default LinkingSupplier;
