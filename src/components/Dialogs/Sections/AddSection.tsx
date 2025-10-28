import React, { PropsWithChildren } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { safePost } from "../../../utils/api";

type FormFields = {
  name: string;
  type: "خزانة" | "رف" | "قسم" | "أخرى";
  description?: string;
  parent_id?: number;
  warehouse_id: number;
  order?: number;
};

const AddSection = React.forwardRef<HTMLDialogElement,PropsWithChildren>((props) => {
  const { parentId, warehouseId, children } = props;

  const {
    register,
    formState: { errors, isValid },
    reset,
    handleSubmit,
  } = useForm<FormFields>({ mode: "onChange" });
  const queryClient = useQueryClient();

  const addSection = async (newSection: FormFields) => {
    const { data, error } = await safePost("sections/store", newSection);
    console.log(data);

    if (data && data.message) {
      toast.success(data.message);
      props?.ref?.current?.close();
    } else if (error) {
      toast.error(error.message);
    } else {
      toast.error("حدث خطأ يرجى المحاولة لاحقاً");
    }
  };

  const mutation = useMutation({
    mutationFn: (newSection: FormFields) => addSection(newSection),
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: props?.queryKey });
    },
    onError: (error: any) => {
      reset();
      toast.error(error.message);
    },
  });

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    if (!isValid) return;
    mutation.mutate({
      ...data,
      parent_id: parentId,
      warehouse_id: warehouseId,
    });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">إضافة قسم جديد</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-3">
          <label htmlFor="name">اسم القسم</label>
          <input
            className="input"
            {...register("name", {
              required: "هذا الحقل مطلوب",
              maxLength: 255,
            })}
          />
          {errors.name && (
            <span className="text-red-500">{errors.name.message}</span>
          )}

          <label htmlFor="type">نوع القسم</label>
          <select
            className="input"
            {...register("type", { required: "هذا الحقل مطلوب" })}
          >
            <option value="">اختر النوع</option>
            <option value="خزانة">خزانة</option>
            <option value="رف">رف</option>
            <option value="قسم">قسم</option>
            <option value="أخرى">أخرى</option>
          </select>
          {errors.type && (
            <span className="text-red-500">{errors.type.message}</span>
          )}

          <label htmlFor="description">الوصف (اختياري)</label>
          <input className="input" {...register("description")} />
          {errors.description && (
            <span className="text-red-500">{errors.description.message}</span>
          )}

          <label htmlFor="order">الترتيب (اختياري)</label>
          <input
            className="input"
            type="number"
            min={0}
            {...register("order", {
              min: { value: 0, message: "يجب أن يكون أكبر أو يساوي صفر" },
            })}
          />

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
});
export default AddSection;
