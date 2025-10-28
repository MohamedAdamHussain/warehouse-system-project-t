import { useQuery } from "@tanstack/react-query";
import { fetchData } from "../../functions/fetchingData";

const useItemsData = () => {
    const {data,isLoading,error,isFetching,refetch} =  useQuery({
        queryKey: ['items'],
        queryFn: fetchData.bind(null, {url: '/items'}),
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