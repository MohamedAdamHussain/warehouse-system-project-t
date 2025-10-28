import { NavLink, useParams } from "react-router-dom";
import { safeGet } from "../../utils/api";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { TabNav } from "@radix-ui/themes";
import DetailLoadingState from "../../components/UI/DetailLoadingState";
import CustomNavigator from "../../components/CustomNavigator";

const SupplierDetail = () => {
  const { id } = useParams();
  const fetchSupplier = async (id: any) => {
    const { data, error } = await safeGet("/suppliers/show/" + id);

    if (data && data?.supplier) {
      return data.supplier;
    }
    if (error) {
      throw new Error(error.message);
    }
  };
  const {
    data: supplier,
    isLoading,
    error,
  } = useQuery({
    queryKey: [`supplier/"${id}`],
    queryFn: () => fetchSupplier(id),
  });
  console.log(supplier);

  return (
    <div className="rtl w-full min-h-screen p-4 flex flex-col gap-4">
      {isLoading && (
       <DetailLoadingState />
      )}
      {!isLoading && supplier && (
        <div>
          <div className="w-full h-50 border border-gray-300 rounded shadow-sm p-4">
            <h1 className="title text-gray-700">{supplier.الاسم}</h1>
            <div className="m-4 text-gray-500">
              <h2>الايميل : {supplier.الايميل}</h2>
              <h2>رقم الهاتف : {supplier["رقم الهاتف"]}</h2>
              <h2>العنوان : {supplier.العنوان}</h2>
            </div>
          </div>
         <CustomNavigator items={[
           { link: "provided-service", text: "العناصر المقدمة" },
           { link: "contracts", text: "العقود" },
           { link: "orders", text: "الطلبات" }
         ]} />
        </div>
      )}
      {error && <div className="text-red-600">{error.message}</div>}{" "}
    </div>
  );
};

export default SupplierDetail;
