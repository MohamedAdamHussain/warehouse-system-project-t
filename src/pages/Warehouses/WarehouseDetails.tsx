
import { Outlet, useParams } from "react-router-dom";
import { useWarehouseDetail } from "../../hooks/warehouses/warehouse-data";
import DetailLoadingState from "../../components/UI/DetailLoadingState";
import {
  WarehouseSectionProvider,
} from "../../context/warehouse-detail";
import CustomNavigator from "../../components/CustomNavigator";

const WarehouseDetails = () => {
  const { id } = useParams();
  const { isLoading, data, error } = useWarehouseDetail(id);



  return (
    <div className="w-full min-h-screen p-4 flex flex-col gap-4 rtl">
      <WarehouseSectionProvider>
        {isLoading && <DetailLoadingState />}
        {!isLoading && data && (
          <>
            <div className="flex flex-col items-start gap-3 w-full h-full border-2 border-gray-300 rounded-md p-4">
              <h1>{data["الاسم"]}</h1>
              <h2>{data["الموقع"]}</h2>
              <h2>{data["رقم الهاتف"]}</h2>
              <h2>{data["created_at"]}</h2>
              <h2>{data["updated_at"]}</h2>
            </div>
            <CustomNavigator items={[
              { link: `/warehouses/${id}/suppliers`, text: "الموردين" },
              { link: `/warehouses/${id}/orders`, text: "الطلبات" },
              { link: `/warehouses/${id}/sections`, text: "الأقسام" },
              { link: `/warehouses/${id}/customers`, text: "الزبائن" }
            ]} />
            
            <div className="flex-1">
              <Outlet />
            </div>
          </>
        )}

        {!isLoading && error && !data && (
          <div>
            <h1>{error.message}</h1>
          </div>
        )}
      </WarehouseSectionProvider>
    </div>
  );
};

export default WarehouseDetails;
