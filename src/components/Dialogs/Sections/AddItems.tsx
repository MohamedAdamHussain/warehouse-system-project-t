import React, { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { safeGet, safePost, safePut } from "../../../utils/api";

type FormValues = {
  name: string;
  description?: string;
  price?: number;
  type_of_item_id?: string;
};

const AddItems = React.forwardRef<HTMLDialogElement, React.PropsWithChildren>(
  (props, ref) => {
    const {
      register,
      formState: { errors, isValid },
      reset,
      handleSubmit,
    } = useForm<FormValues>({ mode: "onChange" });

    const queryClient = useQueryClient();

    const [types, setTypes] = useState<any[]>([]);
    const [typesLoading, setTypesLoading] = useState(false);
    const [typesError, setTypesError] = useState<string | null>(null);

    const fetchTypes = async () => {
      try {
        setTypesLoading(true);
        const { data, error } = await safeGet("type-of-items");
        if (error) throw new Error(error.message);
        // افترض الاستجابة مصفوفة أو تحت data.data
        const list = data?.data ?? data ?? [];
        setTypes(Array.isArray(list) ? list : []);
      } catch (e: any) {
        setTypes([]);
        setTypesError(e?.message || "فشل جلب أنواع الأصناف");
        toast.error(e?.message || "فشل جلب أنواع الأصناف");
      } finally {
        setTypesLoading(false);
      }
    };

    useEffect(() => {
      fetchTypes();
    }, []); // eslint-disable-line

    const addItem = async (newItem: FormValues) => {
      const { data, error } = await safePost("items", newItem);
      const message = data?.data?.message || data?.message;
      if (message) {
        ref?.current?.close();
        toast.success(message);
      } else if (error) {
        toast.error(error.message);
      } else {
        toast.error("حدث خطأ يرجى المحاولة لاحقاً");
      }
    };

    const mutation = useMutation({
      mutationFn: (payload: FormValues) => addItem(payload),
      onSuccess: () => {
        reset();
        queryClient.invalidateQueries({ queryKey: ["items"] });
      },
      onError: (err: any) => {
        reset();
        toast.error(err?.message || "حدث خطأ");
      },
    });

    const onSubmit: SubmitHandler<FormValues> = (data) => {
      if (!isValid) return;
      // ensure numeric price if provided
      const payload = {
        ...data,
        price: data.price !== undefined && data.price !== null ? Number(data.price) : undefined,
      };
      mutation.mutate(payload);
    };

    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">إضافة صنف جديد</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-3">
            <label>اسم الصنف</label>
            <input
              className="input"
              {...register("name", {
                required: "هذا الحقل مطلوب",
                maxLength: { value: 255, message: "يجب ألا يتجاوز 255 حرفًا" },
              })}
            />
            {errors.name && <span className="text-red-500">{errors.name.message}</span>}

            <label>الوصف (اختياري)</label>
            <input className="input" {...register("description", { maxLength: { value: 1000, message: "طويل جدًا" } })} />
            {errors.description && <span className="text-red-500">{errors.description.message}</span>}

            <label>السعر (اختياري)</label>
            <input
              type="number"
              step="0.01"
              className="input"
              {...register("price", {
                valueAsNumber: true,
                min: { value: 0, message: "يجب أن يكون السعر موجبًا" },
              })}
            />
            {errors.price && <span className="text-red-500">{errors.price.message}</span>}

            <label>نوع الصنف (اختياري)</label>
            <select className="input" {...register("type_of_item_id")}>
              <option value="">اختر النوع</option>
              {typesLoading && <option value="">جاري التحميل...</option>}
              {!typesLoading && types.length === 0 && <option value="">لا توجد أنواع</option>}
              {!typesLoading &&
                types.map((t: any) => (
                  <option key={t.id} value={t.id}>
                    {t.name ?? t['الاسم'] ?? t.type_name ?? `نوع ${t.id}`}
                  </option>
                ))}
            </select>
            {typesError && <span className="text-sm text-red-500">{typesError}</span>}

            <button
              type="submit"
              className="bg-blue-500 text-white p-2 rounded hover:shadow-md"
              disabled={!isValid || mutation.isPending}
            >
              {mutation.isPending ? "جاري الإضافة..." : "إضافة"}
            </button>
          </div>
        </form>
      </div>
    );
  }
);

export default AddItems;