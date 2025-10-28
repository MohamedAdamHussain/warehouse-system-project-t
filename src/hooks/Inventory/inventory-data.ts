import { useQuery } from "@tanstack/react-query";
import { safeGet } from "../../utils/api";

const useItemsData = () => {
    const fetchInventoryData = async () => {
        const { data, error } = await safeGet(`/inventory`);
        if (error) {
            throw new Error(error.message || 'حدث خطأ غير متوقع');
        }
        if (data) {
            const fetchedData = Array.from(data?.map((element: any) => {
                const {item,item_id, ...rest} = element;
                return{

                    ...rest,
                    created_at: new Date(rest.created_at).toLocaleDateString('ar-EG'),
                    updated_at: new Date(rest.updated_at).toLocaleDateString('ar-EG'),
                };
        }).reverse() || []);

        return fetchedData;
        }
        return [];
    }
    const {data,isLoading,error,isFetching,refetch} =  useQuery({
        queryKey: ['items'],
        queryFn: fetchInventoryData,
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });

    

    return {
        loading: isLoading,
        data,
        error: error ? error.message : null,
        refetch,
        isFetching
    }
};

export default useItemsData;