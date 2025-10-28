import { useQuery } from "@tanstack/react-query";
import { fetchData } from "../../functions/fetchingData";

const useOrdersData = () => {
    const {data,isLoading,error,isFetching,refetch} =  useQuery({
        queryKey: ['orders'],
        queryFn: fetchData.bind(null, {url: '/orders/index'}),
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });

    const res = data?.map((order: any) => {

        const {  warehouse_supplier_id, warehouse_customer_id,...rest } = order;
        return {
            ...rest,
        };   
    });
    console.log(res);
    return {
        loading: isLoading,
        data:res,
        error: error ? error.message : null,
        refetch,
        isFetching
    }
};

export default useOrdersData;