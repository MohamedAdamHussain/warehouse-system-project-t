import { safeGet } from "../utils/api";
export const fetchWarehouseSupplier = async ({ url}: { url: string }) => {
        const { data, error } = await safeGet(url
        );
        if (error) {
            throw new Error(error.message || 'حدث خطأ غير متوقع')
        }
        if (data) {
            const fetchedData = Array.from(data?.suppliers?.map((element: any) => {
                const {pivot, ...rest} = element;
                return{

                    ...rest,
                    created_at: new Date(rest.created_at).toLocaleDateString('ar-EG'),
                    updated_at: new Date(rest.updated_at).toLocaleDateString('ar-EG'),
                };
            }) || []).reverse();
            return fetchedData;
        }
        return [];
    }
export const fetchWarehouseCustomer = async ({ url}: { url: string }) => {
        const { data, error } = await safeGet(url
        );
        if (error) {
            throw new Error(error.message || 'حدث خطأ غير متوقع')
        }
        if (data) {
            const fetchedData = Array.from(data?.customers?.map((element: any) => {
                const {pivot, ...rest} = element;
                return{

                    ...rest,
                    created_at: new Date(rest.created_at).toLocaleDateString('ar-EG'),
                    updated_at: new Date(rest.updated_at).toLocaleDateString('ar-EG'),
                };
            }) || []).reverse();
            return fetchedData;
        }
        return [];
    }