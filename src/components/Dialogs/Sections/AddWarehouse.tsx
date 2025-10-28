import { SubmitHandler, useForm } from "react-hook-form";
import { safePost } from "../../../utils/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import toast from "react-hot-toast";

type FormValues = {
    الاسم: string;
    'رقم الهاتف'?: string;
    الموقع: string;
  };

const AddWarehouse = React.forwardRef<
  HTMLDialogElement,
  React.PropsWithChildren
>((props, ref) => {

  const { register, formState: { errors, isValid }, reset, handleSubmit } = useForm<FormValues>();
  const queryClient = useQueryClient();
 
  const addWarehouse = async (newWarehouse:any)  => {
  const {data,error} = await safePost('warehouses/store',newWarehouse);
  console.log("data : ",data);
  console.log("errors : ", error);
  
  if(data && data.data.message){
    console.log("ref : ",ref);
    ref?.current?.close();
    toast.success(data.data.message)
  }
  else if (error)
    toast.error(error.message)
  else {
    toast.error("حدث خطأ يرجى المحاولة لاحقا")
  }
}

  const mutation = useMutation({
    mutationFn: (newWarehouse) =>addWarehouse(newWarehouse) ,
    onSuccess: () => {
      reset();
      
     queryClient.invalidateQueries({ queryKey: ['warehouses'] });
    },
    
    onError: (error: any) => {
      reset()
      toast.error(error.message)
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    if(!isValid) return;
    console.log(data);
    mutation.mutate(data);
    if(mutation.isError){
      throw new Error(mutation.error)
    }
  };



  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">إضافة مستودع جديد</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-3">
          <label htmlFor="name">اسم المستودع</label>
          <input
            className="input"
            {...register("الاسم", { required: true, pattern: /.+/ })}
            
          />{errors.الاسم && <span className="text-red-500">هذا الحقل مطلوب</span>}
          <label htmlFor="phone">رقم الهاتف (اختياري)</label>
          <input
            className="input"
            {...register("رقم الهاتف",
            { required: false, pattern: /^(\+?\d{1,3}[- ]?)?\d{10}$/ })}
          />
            {errors['رقم الهاتف'] && <span className="text-red-500">رقم الهاتف غير صالح</span>}
          <label htmlFor="address">العنوان</label>
          <input
            className="input"
            {...register("الموقع", { required: true, pattern: /.+/ })}
            
          />
          {errors.الموقع && <span className="text-red-500">هذا الحقل مطلوب</span>}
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

export default AddWarehouse;


