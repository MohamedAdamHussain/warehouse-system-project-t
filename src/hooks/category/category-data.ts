import { useQuery } from "@tanstack/react-query";
import { fetchData } from "../../functions/fetchingData";

const useCategoryData = () => {
    const {data,isLoading,error,isFetching,refetch} =  useQuery({
        queryKey: ['category'],
        queryFn: fetchData.bind(null, {url: '/type-of-items'}),
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });

    return {data,isLoading,error:error ? error.message : null,isFetching,refetch};
};

export default useCategoryData;