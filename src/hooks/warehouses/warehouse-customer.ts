import { safeGet } from '../../utils/api';
import { useQuery } from '@tanstack/react-query';
import { fetchWarehouseCustomer } from '../../functions/fetchingDetails';

const useWarehouseCustomer = ({ id }: { id: string }) => {
    console.log("Warehouse Customer data hook opened" + id)
    // const fetchWarehouseCustomer = async () => {
    //     const { data, error } = await safeGet(`/warehouses/warehouse-customers/${id}`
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
        queryKey: ['warehouse-customer', id],
        queryFn: () => fetchWarehouseCustomer({ url: `warehouses/warehouse-customers/${id}` }),
        retry: 1
    });
console.log(
    "data" , data
);


    return {
        loading: isLoading,
        data,
        error: error ? error.message : null,
        refetch,
        isFetching
    }

}
export default useWarehouseCustomer;

const useUnlinkedCustomer = ({ id }: { id: string }) => {
    // console.log("Unlinked Customer data hook opened"+id)
    const fetchWarehouseCustomer = async () => {
        const { data, error } = await safeGet(`warehouses/${id}/unlinked-customers`
        );
        if (error) {
            throw new Error(error.message || 'حدث خطأ غير متوقع')
        }
        if (data) {
            return data.unlinked_customers;
        }
        return [];
    }
    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: ['unlinked-customer', id],
        queryFn: fetchWarehouseCustomer,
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
export { useUnlinkedCustomer };

