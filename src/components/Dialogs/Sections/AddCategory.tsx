import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { safePost } from "../../../utils/api";

type FormValues = {
  name: string;
  description?: string;
};

const AddCategory = React.forwardRef<HTMLDialogElement, React.PropsWithChildren>(
  (props, ref) => {
    const {
      register,
      formState: { errors, isValid },
      reset,
      handleSubmit,
    } = useForm<FormValues>({ mode: "onChange" });

    const queryClient = useQueryClient();

    const addCategory = async (newCategory: FormValues) => {
      const { data, error } = await safePost("type-of-items", newCategory);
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
      mutationFn: (payload: FormValues) => addCategory(payload),
      onSuccess: () => {
        reset();
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
      onError: (err: any) => {
        reset();
        toast.error(err?.message || "حدث خطأ");
      },
    });

    const onSubmit: SubmitHandler<FormValues> = (data) => {
      if (!isValid) return;
      mutation.mutate(data);
    };

    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">إضافة فئة جديدة</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-3">
            <label>اسم الفئة</label>
            <input
              className="input"
              {...register("name", {
                required: "هذا الحقل مطلوب",
                maxLength: { value: 255, message: "يجب ألا يتجاوز 255 حرفًا" },
              })}
            />
            {errors.name && <span className="text-red-500">{errors.name.message}</span>}

            <label>الوصف (اختياري)</label>
            <input
              className="input"
              {...register("description", { maxLength: { value: 1000, message: "طويل جدًا" } })}
            />
            {errors.description && <span className="text-red-500">{errors.description.message}</span>}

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

export default AddCategory;