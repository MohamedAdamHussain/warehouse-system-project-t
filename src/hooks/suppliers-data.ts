import { useQuery } from "@tanstack/react-query"
import Supplier from "../types/supplier";
import { fetchData } from "../functions/fetchingData";

const useSuppliersData = () => {
    const { data, isLoading, error ,refetch,isFetching } = useQuery<Supplier[], Error>({
        queryKey: ['suppliers'],
        queryFn: fetchData.bind(null, {url: '/suppliers/index'}),
        retry: 1, // Retry once on failure
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
    return {
        loading: isLoading,
        data,
        error: error ? error.message : null,
        refetch,
        isFetching
    }
}

export default useSuppliersData;

