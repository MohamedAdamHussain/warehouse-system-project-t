import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { AlertCircle, Loader2 } from "lucide-react";
import Table from "../components/Table";
import {  useLocation, useNavigate, useNavigation } from "react-router-dom";

interface MainContentProps {
  loading: boolean;
  error: string | null;
  data: any[];
  fetching: boolean;
  pluralName: string;
}

const MainContent = ({
  loading,
  error,
  data: warehouses,
  fetching,
  pluralName,
}: MainContentProps) => {
  // console.log("Rendering MainContent with props:", { loading, error, warehouses ,});
  //   const [datastate, setDatastate] = useState({ loading, error, warehouses,fetching });

  //   useEffect(() => {
  //     setDatastate({ loading, error, warehouses,fetching });
  //   }, [loading, error, warehouses,fetching]);

  // أضف زر الإجراءات لكل صف
  const navigate= useNavigate()
  const warehousesWithActions = warehouses?.map((warehouse) => ({
    ...warehouse,
    الإجراءات: (
      <button className="p-2 border border-gray-300 rounded-md hover:bg-blue-100" onClick={()=> {navigate(`${warehouse.id}`)}}>
        عرض التفاصيل
      </button>
    ),
  })) || [];

  const columns =
    warehousesWithActions.length > 0
      ? Object.keys(warehousesWithActions[0])
          .map((key) => ({
            accessorKey: key,
            header: key === "الإجراءات" ? "الإجراءات" : key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, " "),
          }))
          .reverse()
      : [];

  const table = useReactTable({
    data: warehousesWithActions,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div>
      <div className="w-full min-h- flex justify-center items-center border border-solid border-gray-200">
        {(loading || fetching) && (
          <div className="flex flex-col items-center my-10">
            <Loader2 className="animate-spin color-blue-500" /> جاري التحميل...
          </div>
        )}
        {error && (
          // <div className="text-red-500 text-center my-10">
          //   {error || "حدث خطأ غير متوقع"}
          // </div>
          <div className="text-red-500 text-center my-10 flex flex-col items-center">
            <AlertCircle />
            {error || "حدث خطأ غير متوقع"}
          </div>
        )}
        {!loading &&
          !fetching &&
          !error &&
          warehouses &&
          warehouses.length === 0 && (
            <div className="text-red-500 text-center my-10 flex flex-col items-center">
              <AlertCircle />
              لا يوجد {pluralName} مسجلة في هذا النظام
            </div>
          )}
      </div>
      {!loading &&
        !fetching &&
        !error &&
        warehouses &&
        warehouses.length > 0 && <Table data={warehousesWithActions} columns={columns} />}
    </div>
  );
};

export default MainContent;
