import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { safePost } from "../../../utils/api";

type FormValues = {
  الاسم: string;
  الايميل?: string;
  "رقم الهاتف"?: string;
  العنوان?: string;
};

const AddCustomer = React.forwardRef<HTMLDialogElement, React.PropsWithChildren>(
  (props, ref) => {
    const { register, formState: { errors, isValid }, reset, handleSubmit } = useForm<FormValues>({ mode: "onChange" });
    const queryClient = useQueryClient();

    const addCustomer = async (newCustomer: any) => {
      // اضبط المسار إذا كان endpoint مختلفاً عندك
      const { data, error } = await safePost("customers/store", newCustomer);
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
      mutationFn: (payload: FormValues) => addCustomer(payload),
      onSuccess: () => {
        reset();
        queryClient.invalidateQueries({ queryKey: ["customers"] });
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
        <h1 className="text-2xl font-bold mb-4">إضافة زبون جديد</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-3">
            <label>الاسم</label>
            <input
              className="input"
              {...register("الاسم", { required: "هذا الحقل مطلوب", maxLength: { value: 255, message: "يجب ألا يتجاوز 255 حرفًا" } })}
            />
            {errors.الاسم && <span className="text-red-500">{errors.الاسم.message}</span>}

            <label>الايميل (اختياري)</label>
            <input className="input" {...register("الايميل")} />

            <label>رقم الهاتف (اختياري)</label>
            <input className="input" {...register("رقم الهاتف")} />

            <label>العنوان (اختياري)</label>
            <input className="input" {...register("العنوان")} />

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

export default AddCustomer;