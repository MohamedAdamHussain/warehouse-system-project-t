import { safeGet } from '../../utils/api';
import { useQuery } from '@tanstack/react-query';
import Supplier from '../../types/supplier';
import { fetchWarehouseSupplier } from '../../functions/fetchingDetails';

const useWarehouseSupplier = ({ id }: { id: string }) => {
    console.log("Warehouse Supplier data hook opened" + id)
    // const fetchWarehouseSupplier = async () => {
    //     const { data, error } = await safeGet(`/warehouses/warehouse-suppliers/${id}`
    //     );
    //     if (error) {
    //         throw new Error(error.message || 'حدث خطأ غير متوقع')
    //     }
    //     if (data) {
    //         return (data as {suppliers: Supplier[]}).suppliers;
    //     }
    //     return [];
    // }
    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: ['warehouse-supplier', id],
        queryFn: () => fetchWarehouseSupplier({ url: `warehouses/warehouse-suppliers/${id}` }),
        retry: 1
    });


    return {
        loading: isLoading,
        data,
        error: error ? error.message : null,
        refetch,
        isFetching
    }

}
export default useWarehouseSupplier;

const useUnlinkedSupplier = ({ id }: { id: string }) => {
    // console.log("Unlinked Supplier data hook opened"+id)
    const fetchWarehouseSupplier = async () => {
        const { data, error } = await safeGet(`warehouses/${id}/unlinked-suppliers`
        );
        if (error) {
            throw new Error(error.message || 'حدث خطأ غير متوقع')
        }
        if (data) {
            return data.unlinked_suppliers;
        }
        return [];
    }
    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: ['unlinked-supplier', id],
        queryFn: fetchWarehouseSupplier,
        retry: 1
    });


    return {
        loading: isLoading,
        suppliers: data,
        error: error ? error.message : null,
        refetch,
        isFetching
    }

}
export { useUnlinkedSupplier };

