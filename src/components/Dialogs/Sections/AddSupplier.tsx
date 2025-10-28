
import { SubmitHandler, useForm } from "react-hook-form";
import { safePost } from "../../../utils/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import toast from "react-hot-toast";
type formValues = {
    الاسم:string,
    الايميل:string,
    "رقم الهاتف":string,
    العنوان:string
}
const AddSupplier = React.forwardRef<
  HTMLDialogElement,
  React.PropsWithChildren
>((props, ref) => {

  const { register, formState: { errors, isValid }, reset, handleSubmit } = useForm<formValues>();
  const queryClient = useQueryClient();
 
  const addSupplier = async (newSupplier:any)  => {
  const {data,error} = await safePost('suppliers/store',newSupplier);
  console.log("data : ",data);
  console.log("errors : ", error);
  
  if(data && data.data.message){
    toast.success(data.data.message)
  } else if (error) {
    toast.error(error.message);
  }
  // else if (error)
  //   toast.error(error.message)
  // else {
  //   toast.error("حدث خطأ يرجى المحاولة لاحقا")
  // }
  // throw new Error('حدث خطأ يرجى المحاولة لاحقاً')
}

  const mutation = useMutation({
    mutationFn: (newSupplier) =>addSupplier(newSupplier) ,
    onSuccess: () => {
      console.log("onSuccess!!!!!!!!!");
      
      reset();
      ref?.current?.close();
     queryClient.invalidateQueries({ queryKey: ['suppliers'] });
    },
    onError: (error: any) => {
      console.log("onError!!!!!!!!")
      reset()
    }
  });

  const onSubmit: SubmitHandler<formValues> = (data) => {
    console.log("Submitted")
    if(!isValid) return;
    mutation.mutate(data);
    // if(mutation.isError){
    //   throw new Error(mutation.error)
    // }
  };



  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">إضافة مورد جديد</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-3">
          <label htmlFor="name">اسم المورد</label>
          <input
            className="input"
            {...register('الاسم', { required:'هذا الحقل مطلوب', pattern: /.+/ })}
            
          />
          {/* {errors.name && <span className="text-red-500">هذا الحقل مطلوب</span>} */}
          {errors.الاسم && <span className="text-red-500">{errors.الاسم.message}</span>}
          <label htmlFor="email">الايميل(اختياري)</label>
          <input
            className="input"
            {...register('الايميل',
              { required: false, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
          />
          {/* {errors.contact_email && <span className="text-red-500">البريد الإلكتروني غير صالح</span>} */}
          {errors.الايميل && <span className="text-red-500">{errors.الايميل.message}</span>}
          <label htmlFor="phone">رقم الهاتف</label>
          <input
            className="input"
            {...register('رقم الهاتف',
              { required: false, pattern: /^((\+\d{1,3}[- ]?)?\d{7,15})$/ })}
          />
          {/* {errors.phone_number && <span className="text-red-500">رقم الهاتف غير صالح</span>} */}
          {errors["رقم الهاتف"] && <span className="text-red-500">{errors["رقم الهاتف"].message}</span>}
          <label htmlFor="address">العنوان</label>
          <input
            className="input"
            {...register("العنوان", { required: true, pattern: /.+/ })}
            
          />
          {/* {errors.address && <span className="text-red-500">هذا الحقل مطلوب</span>} */}
          {errors.العنوان && <span className="text-red-500">{errors.العنوان.message}</span>}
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

export default AddSupplier;



