// import React, { PropsWithChildren } from "react";
// import DialogTemplate from "../DialogTemplate";
// import useWarehouseData from "../../../hooks/warehouses/warehouse-data";
// import useWarehouseSupplier from "../../../hooks/warehouses/warehouse-supplier";

// const MakeOrder = React.forwardRef<HTMLDialogElement, PropsWithChildren>(
//   (props, ref) => {

//       const [selectedWarehouse, setSelectedWarehouse] = React.useState<string | null>(null);
//     const { warehouses, loading, error } = useWarehouseData();
//     const { data, loading: supplierLoading, error: supplierError } = useWarehouseSupplier(selectedWarehouse);

//     return (
//       <div className="flex flex-col gap-4">
//         <h2 className="text-lg font-semibold">إنشاء طلب جديد</h2>
//         <p className="text-sm text-gray-500">
//           يرجى ملء التفاصيل أدناه لإنشاء طلب جديد.
//         </p>
//         <div className="flex justify-between">
//         <select className="border border-gray-300 rounded p-2">
//           {loading && <option>جاري التحميل...</option>}
//           {!loading && error && <option>حدث خطأ ما</option>}
//           {!loading && !error && warehouses && warehouses.length === 0 && (
//             <option>لا توجد مستودعات متاحة</option>
//           )}
//           {!loading && !error && warehouses && warehouses.map((item) => (
//             <option key={item.id} value={item.id} onClick={() => setSelectedWarehouse(item.id)}>
//               {item.name}
//             </option>
//           ))}
//         </select>
//         <select className="border border-gray-300 rounded p-2">
//           <option value="">اختر المورد</option>
//           {supplierLoading && <option>جاري التحميل...</option>}
//           {!supplierLoading && supplierError && <option>حدث خطأ ما</option>}
//           {!supplierLoading && !supplierError && data && data.length === 0 && (
//             <option>لا توجد موردين متاحة</option>
//           )}
//           {!supplierLoading && !supplierError && data && data.map((item) => (
//             <option key={item.id} value={item.id} onClick={() => setSelectedWarehouse(item.id)}>
//               {item.name}
//             </option>
//           ))}
//         </select>
//         {selectedWarehouse && <div>selected warehouse: {selectedWarehouse}</div>}
//         <button className="bg-blue-500 text-white rounded p-2">إنشاء الطلب</button>
//       </div>
//     </div>
//   );
// });

// export default MakeOrder;

import React, { PropsWithChildren, useEffect, useState } from "react";
import DialogTemplate from "../DialogTemplate";
import useWarehouseData from "../../../hooks/warehouses/warehouse-data";
import { SubmitHandler, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { safeGet, safePost } from "../../../utils/api";
import toast from "react-hot-toast";

type FormValues = {
  warehouse?: string;
  supplier?: string; // used when type === 'incoming'
  customer?: string; // used when type === 'outgoing'
  note?: string;
  type?: "incoming" | "outgoing";
};

const MakeOrder = React.forwardRef<HTMLDialogElement, PropsWithChildren>(
  (props, ref) => {
    const { warehouses, loading, error } = useWarehouseData();

    const {
      register,
      handleSubmit,
      watch,
      setValue,
      reset,
      formState: { errors, isValid },
    } = useForm<FormValues>({ mode: "onChange" });

    const selectedWarehouse = watch("warehouse") || null;
    const selectedType = watch("type") || null;
    const selectedSupplier = watch("supplier") || null;
    const selectedCustomer = watch("customer") || null;

    // generic relation id for warehouse<->supplier or warehouse<->customer pivot
    const [warehouseRelationId, setWarehouseRelationId] = useState<number | null>(null);
    const [relationLoading, setRelationLoading] = useState(false);
    const [relationError, setRelationError] = useState<string | null>(null);

    const [suppliers, setSuppliers] = useState<any[]>([]);
    const [customers, setCustomers] = useState<any[]>([]);
    const queryClient = useQueryClient();

    // items state
    const [items, setItems] = useState<any[]>([]);
    const [itemsLoading, setItemsLoading] = useState(false);
    const [itemsError, setItemsError] = useState<string | null>(null);

    const [selectedItems, setSelectedItems] = useState<
      { item_id: number; name: string; quantity: number; price: number }[]
    >([]);

    // fetch suppliers for warehouse
    const suppliersMutation = useMutation({
      mutationFn: async (warehouseId: string) => {
        const { data, error } = await safeGet(`warehouses/warehouse-suppliers/${warehouseId}`);
        if (error) throw new Error(error.message);
        return data;
      },
      onSuccess: (res: any) => {
        setSuppliers(Array.isArray(res?.suppliers) ? res.suppliers : res?.suppliers ?? []);
      },
      onError: (err: any) => {
        setSuppliers([]);
        toast.error(err?.message || "فشل جلب الموردين");
      },
    });

    // fetch customers for warehouse
    const customersMutation = useMutation({
      mutationFn: async (warehouseId: string) => {
        const { data, error } = await safeGet(`warehouses/warehouse-customers/${warehouseId}`);
        if (error) throw new Error(error.message);
        return data;
      },
      onSuccess: (res: any) => {
        setCustomers(Array.isArray(res?.customers) ? res.customers : res?.customers ?? []);
      },
      onError: (err: any) => {
        setCustomers([]);
        toast.error(err?.message || "فشل جلب الزبائن");
      },
    });

    // when warehouse or type changes -> clear dependent fields and fetch counterparties
    useEffect(() => {
      setValue("supplier", "");
      setValue("customer", "");
      setSelectedItems([]);
      setWarehouseRelationId(null);

      if (!selectedWarehouse) {
        setSuppliers([]);
        setCustomers([]);
        return;
      }

      if (selectedType === "incoming") {
        suppliersMutation.mutate(selectedWarehouse);
        setCustomers([]);
      } else if (selectedType === "outgoing") {
        customersMutation.mutate(selectedWarehouse);
        setSuppliers([]);
      } else {
        // none
        setSuppliers([]);
        setCustomers([]);
      }
    }, [selectedWarehouse, selectedType]); // eslint-disable-line

    // fetch relation pivot id depending on selected type and selected counterparty
    useEffect(() => {
      setWarehouseRelationId(null);
      setRelationError(null);
      if (!selectedWarehouse) return;
      if (selectedType === "incoming" && !selectedSupplier) return;
      if (selectedType === "outgoing" && !selectedCustomer) return;

      let mounted = true;
      (async () => {
        try {
          setRelationLoading(true);
          if (selectedType === "incoming") {
            const payload = { warehouse_id: selectedWarehouse, supplier_id: selectedSupplier };
            const { data, error } = await safePost("orders/get-warehouse-supplier-id", payload);
            if (!mounted) return;
            if (error) {
              setRelationError(error.message || "فشل الحصول على المعرف");
              toast.error(error.message || "فشل الحصول على المعرف");
              return;
            }
            setWarehouseRelationId(data?.warehouse_supplier_id ?? null);
          } else if (selectedType === "outgoing") {
            const payload = { warehouse_id: selectedWarehouse, customer_id: selectedCustomer };
            const { data, error } = await safePost("orders/get-warehouse-customer-id", payload);
            if (!mounted) return;
            if (error) {
              setRelationError(error.message || "فشل الحصول على المعرف");
              toast.error(error.message || "فشل الحصول على المعرف");
              return;
            }
            setWarehouseRelationId(data?.warehouse_customer_id ?? data?.warehouse_relation_id ?? null);
          }
        } catch (e: any) {
          if (!mounted) return;
          setRelationError(e?.message || "خطأ");
          toast.error(e?.message || "خطأ");
        } finally {
          if (mounted) setRelationLoading(false);
        }
      })();

      return () => {
        mounted = false;
      };
    }, [selectedWarehouse, selectedType, selectedSupplier, selectedCustomer]); // eslint-disable-line

    // fetch items
    const fetchItems = async () => {
      try {
        setItemsLoading(true);
        setItemsError(null);
        const { data, error } = await safeGet("items");
        if (error) throw new Error(error.message);
        const list = data?.data ?? data?.items ?? data ?? [];
        setItems(Array.isArray(list) ? list : []);
      } catch (e: any) {
        setItemsError(e?.message || "فشل جلب العناصر");
        setItems([]);
        toast.error(e?.message || "فشل جلب العناصر");
      } finally {
        setItemsLoading(false);
      }
    };

    useEffect(() => {
      fetchItems();
    }, []); // eslint-disable-line

    const addItemToOrder = (it: any) => {
      const exists = selectedItems.find((s) => s.item_id === it.id);
      if (exists) {
        toast("تمت إضافة العنصر بالفعل");
        return;
      }
      const price = it.price ?? it.default_price ?? 0;
      setSelectedItems([
        ...selectedItems,
        { item_id: it.id, name: it.name ?? it["الاسم"] ?? "item", quantity: 1, price: Number(price) },
      ]);
    };

    const removeSelectedItem = (item_id: number) => {
      setSelectedItems(selectedItems.filter((s) => s.item_id !== item_id));
    };

    const updateSelectedItem = (item_id: number, changes: Partial<{ quantity: number; price: number }>) => {
      setSelectedItems((prev) => prev.map((s) => (s.item_id === item_id ? { ...s, ...changes } : s)));
    };

    const createOrder = async (newOrder: any) => {
      const { data, error } = await safePost("orders/make-order", newOrder);
      const message = data?.data?.message || data?.message;
      if (message) {
        ref?.current?.close();
        toast.success(message);
      } else if (error) {
        toast.error(error.message);
      } else {
        toast.success("تم إنشاء الطلب بنجاح");
      }
    };

    const mutation = useMutation({
      mutationFn: (payload: any) => createOrder(payload),
      onSuccess: () => {
        reset();
        setSelectedItems([]);
        queryClient.invalidateQueries({ queryKey: ["orders"] });
      },
      onError: (err: any) => {
        reset();
        toast.error(err?.message || "حدث خطأ");
      },
    });

    const onSubmit: SubmitHandler<FormValues> = (data) => {
      if (!isValid) return;

      if (!warehouseRelationId) {
        if (relationLoading) {
          toast.error("جارٍ الحصول على معرف العلاقة، يرجى الانتظار");
          return;
        }
        toast.error("معرف العلاقة مطلوب قبل الإرسال");
        return;
      }

      if (selectedItems.length === 0) {
        toast.error("يجب اختيار عنصر واحد على الأقل");
        return;
      }

      for (const s of selectedItems) {
        if (!s.quantity || s.quantity < 1) {
          toast.error(`الكمية غير صحيحة للعنصر ${s.name}`);
          return;
        }
        if (s.price == null || s.price < 0) {
          toast.error(`السعر غير صحيح للعنصر ${s.name}`);
          return;
        }
      }

      // build payload and include correct pivot key depending on type
      const payload: any = {
        type: data.type,
        items: selectedItems.map((s) => ({ item_id: s.item_id, quantity: s.quantity, price: s.price })),
        note: data.note,
      };

      if (selectedType === "incoming") {
        // backend expects warehouse_supplier_id for incoming orders
        payload.warehouse_supplier_id = warehouseRelationId;
      } else if (selectedType === "outgoing") {
        // backend expects warehouse_customer_id for outgoing orders
        payload.warehouse_customer_id = warehouseRelationId;
      }

      // If backend expects a different key for customers, change payload accordingly on backend or here.
      mutation.mutate(payload);
    };

    return (
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">إنشاء طلب جديد</h2>
        <p className="text-sm text-gray-500">املأ التفاصيل لإنشاء الطلب.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block mb-1">اختر المستودع</label>
            <select className="input w-full" {...register("warehouse", { required: "المستودع مطلوب" })} defaultValue="">
              <option value="">اختر المستودع</option>
              {loading && <option value="">جاري التحميل...</option>}
              {!loading && error && <option value="">خطأ</option>}
              {!loading &&
                !error &&
                warehouses &&
                warehouses.map((w: any) => (
                  <option key={w.id} value={w.id}>
                    {w["الاسم"] ?? w.name}
                  </option>
                ))}
            </select>
            {errors.warehouse && <span className="text-red-500">{errors.warehouse.message}</span>}
          </div>

          <div className="space-y-2">
            <label className="block mb-1">نوع الطلب</label>
            <select className="input w-full" {...register("type", { required: "نوع الطلب مطلوب" })} defaultValue="">
              <option value="">اختر النوع</option>
              <option value="incoming">وارد (incoming)</option>
              <option value="outgoing">صادر (outgoing)</option>
            </select>
            {errors.type && <span className="text-red-500">{errors.type.message}</span>}
          </div>

          {/* conditional counterpart selector */}
          {selectedType === "incoming" && (
            <div className="md:col-span-2 space-y-2">
              <label className="block mb-1">اختر المورد</label>
              <div className="flex gap-2 items-center">
                <select className="input flex-1" {...register("supplier", { required: "المورد مطلوب" })} defaultValue="" disabled={!selectedWarehouse || suppliersMutation.isLoading}>
                  <option value="">اختر المورد</option>
                  {suppliersMutation.isLoading && <option value="">جاري التحميل...</option>}
                  {!suppliersMutation.isLoading && suppliers.length === 0 && <option value="">لا توجد موردين</option>}
                  {!suppliersMutation.isLoading &&
                    suppliers.map((s: any) => (
                      <option key={s.id} value={s.id}>
                        {s["الاسم"] ?? s.name}
                      </option>
                    ))}
                </select>
                <div className="text-sm text-gray-600">
                  {relationLoading ? "جارٍ الحصول على المعرف..." : warehouseRelationId ? "معرّف العلاقة موجود" : relationError ?? ""}
                </div>
              </div>
              {errors.supplier && <span className="text-red-500">{errors.supplier.message}</span>}
            </div>
          )}

          {selectedType === "outgoing" && (
            <div className="md:col-span-2 space-y-2">
              <label className="block mb-1">اختر الزبون</label>
              <div className="flex gap-2 items-center">
                <select className="input flex-1" {...register("customer", { required: "الزبون مطلوب" })} defaultValue="" disabled={!selectedWarehouse || customersMutation.isLoading}>
                  <option value="">اختر الزبون</option>
                  {customersMutation.isLoading && <option value="">جاري التحميل...</option>}
                  {!customersMutation.isLoading && customers.length === 0 && <option value="">لا توجد زبائن</option>}
                  {!customersMutation.isLoading &&
                    customers.map((c: any) => (
                      <option key={c.id} value={c.id}>
                        {c["الاسم"] ?? c.name}
                      </option>
                    ))}
                </select>
                <div className="text-sm text-gray-600">
                  {relationLoading ? "جارٍ الحصول على المعرف..." : warehouseRelationId ? "معرّف العلاقة موجود" : relationError ?? ""}
                </div>
              </div>
              {errors.customer && <span className="text-red-500">{errors.customer.message}</span>}
            </div>
          )}

          <div className="md:col-span-2">
            <label className="block mb-1">ملاحظة (اختياري)</label>
            <input className="input w-full" {...register("note")} />
          </div>

          {/* Items picker - full width */}
          <div className="md:col-span-2">
            <label className="block mb-1">قائمة العناصر</label>
            <div className="border rounded p-2 max-h-56 overflow-auto">
              {itemsLoading && <div className="text-sm">جاري تحميل العناصر...</div>}
              {itemsError && <div className="text-sm text-red-500">{itemsError}</div>}
              {!itemsLoading && items.length === 0 && <div className="text-sm">لا توجد عناصر</div>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {items.map((it: any) => (
                  <div key={it.id} className="flex items-center justify-between p-2 border rounded">
                    <div>
                      <div className="font-medium">{it.name ?? it["الاسم"]}</div>
                      <div className="text-xs text-gray-500">السعر: {it.price ?? it.default_price ?? 0}</div>
                    </div>
                    <button type="button" className="text-sm bg-green-500 text-white px-3 py-1 rounded" onClick={() => addItemToOrder(it)}>
                      أضف
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selected items */}
          <div className="md:col-span-2">
            <label className="block mb-1">العناصر المضافة إلى الطلب</label>
            {selectedItems.length === 0 && <div className="text-sm">لم يتم إضافة عناصر بعد</div>}
            <div className="flex flex-col gap-2">
              {selectedItems.map((s) => (
                <div key={s.item_id} className="flex gap-2 items-center">
                  <div className="flex-1">
                    <div className="font-medium">{s.name}</div>
                  </div>
                  <input type="number" min={1} className="input w-24" value={s.quantity} onChange={(e) => updateSelectedItem(s.item_id, { quantity: Number(e.target.value || 1) })} />
                  <input type="number" min={0} step="0.01" className="input w-32" value={s.price} onChange={(e) => updateSelectedItem(s.item_id, { price: Number(e.target.value || 0) })} />
                  <button type="button" className="text-sm bg-red-500 text-white px-2 py-1 rounded" onClick={() => removeSelectedItem(s.item_id)}>
                    إزالة
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 flex justify-end gap-2">
            <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:shadow-md" disabled={!isValid || mutation.isLoading}>
              {mutation.isLoading ? "جاري الإنشاء..." : "إنشاء الطلب"}
            </button>
          </div>
        </form>
      </div>
    );
  }
);

export default MakeOrder;