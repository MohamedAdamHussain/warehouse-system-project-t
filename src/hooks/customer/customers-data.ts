import { useQuery } from "@tanstack/react-query";
import { fetchData } from "../../functions/fetchingData";

const useCustomerData = () => {

    const { data, isLoading, error, refetch, isFetching } = useQuery({
        queryKey: ['customers'],
        queryFn: fetchData.bind(null, {url: '/customers/index'}),
        retry: 1, // Retry once on failure
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
    console.log("customers :" ,data);
    
    return { data, isLoading, error: error ? error.message : null, refetch, isFetching };
}


export default useCustomerData;