import { useQuery } from "@tanstack/react-query";
import { fetchData } from "../functions/fetchingData";

const useUnitData = () => {

    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: ['units'],
        queryFn: fetchData.bind(null, {url: '/units/index'}),
        retry: 1, // Retry once on failure
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
    return { data, isLoading, error: error ? error.message : null, refetch, isFetching };
}


export default useUnitData;