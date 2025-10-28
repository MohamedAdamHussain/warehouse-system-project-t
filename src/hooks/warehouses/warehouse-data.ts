import { safeGet } from "../../utils/api";
import Warehouse from "../../types/warehouse";
import {
    useQuery,
} from '@tanstack/react-query'
import { fetchData } from "../../functions/fetchingData";

const useWarehouseData = () => {

    const { data: warehouses, isLoading, error, refetch, isFetching } = useQuery<Warehouse[], Error>({
        queryKey: ['warehouses'],
        queryFn: fetchData.bind(null,{url:'warehouses/index'}),
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: 1, // Retry once on failure
    });


    return {
        loading: isLoading,
        warehouses,
        error: error ? error.message : null,
        refetch,
        isFetching
    }
}

export default useWarehouseData;

// const fetchWarehouses = async () => {
//     const { data, error } = await safeGet('warehouses/index');

//     if (error) throw new Error(error.message || 'حدث خطأ غير متوقع');

//     if (!data || !Array.isArray(data)) {
//         return [];
//     }

//     if (data && data.length > 0) {
//         const warehouses: Warehouse[] = data.map((warehouse: Warehouse) => {
//                 return {
//                 ...warehouse,
//                 created_at: new Date(warehouse.created_at).toLocaleDateString('ar-EG') as unknown as Date['toLocaleDateString'],
//                 updated_at: new Date(warehouse.updated_at).toLocaleDateString('ar-EG') as unknown as Date['toLocaleDateString'],
//             }
//         })   ;

//         return warehouses;
//     }
//     return [];
// }

export const useWarehouseDetail = (id: string) => {
    const { data, error, isLoading } = useQuery({
        queryKey: [`warehouse-[${id}]`], queryFn: () => showWarehouse(id)
    });
    console.log(data);
    
    return {
        data,
        error,
        isLoading
    }
}

const showWarehouse = async (id: string) => {

    const { data, error } = await safeGet('/warehouses/show/' + id);

    if (error) throw new Error(error.message || 'حدث خطأ غير متوقع');
    // console.log("data : ", data);
    // console.log('data.data,', data.data);
    
    if (data && data as unknown as Warehouse) {
        data.created_at = new Date(data.created_at).toLocaleDateString('ar-EG');
        data.updated_at = new Date(data.updated_at).toLocaleDateString('ar-EG');
        // console.log("data.data : ", data as unknown as Warehouse);
        return data  as unknown as Warehouse;
    } else {
        return null;
    }
}