import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { safePost } from "../../../utils/api";

type FormValues = {
  name: string;
  abbreviation?: string;
  description?: string;
};

const AddUnit = React.forwardRef<HTMLDialogElement, React.PropsWithChildren>(
  (props, ref) => {
    const {
      register,
      formState: { errors, isValid },
      reset,
      handleSubmit,
    } = useForm<FormValues>({ mode: "onChange" });

    const queryClient = useQueryClient();

    const addUnit = async (newUnit: FormValues) => {
      const { data, error } = await safePost("units/store", newUnit);
      console.log("data : ", data);
      console.log("error : ", error);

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
      mutationFn: (newUnit: FormValues) => addUnit(newUnit),
      onSuccess: () => {
        reset();
        queryClient.invalidateQueries({ queryKey: ["units"] });
      },
      onError: (error: any) => {
        reset();
        toast.error(error?.message || "حدث خطأ");
      },
    });

    const onSubmit: SubmitHandler<FormValues> = (data) => {
      if (!isValid) return;
      mutation.mutate(data);
    };

    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">إضافة وحدة جديدة</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-3">
            <label htmlFor="name">اسم الوحدة</label>
            <input
              className="input"
              {...register("name", {
                required: "هذا الحقل مطلوب",
                maxLength: { value: 255, message: "يجب ألا يتجاوز 255 حرفًا" },
              })}
            />
            {errors.name && (
              <span className="text-red-500">{errors.name.message}</span>
            )}

            <label htmlFor="abbr">الاختصار (اختياري)</label>
            <input
              className="input"
              {...register("abbreviation", {
                maxLength: { value: 50, message: "الاختصار طويل جدًا" },
              })}
            />
            {errors.abbreviation && (
              <span className="text-red-500">{errors.abbreviation.message}</span>
            )}

            <label htmlFor="description">الوصف (اختياري)</label>
            <input className="input" {...register("description")} />
            {errors.description && (
              <span className="text-red-500">{errors.description.message}</span>
            )}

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

export default AddUnit;
