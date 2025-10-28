import { safeGet } from "../utils/api";

export const fetchData = async ({url}: {url: string}) => {
    const { data, error } = await safeGet(url);
    // console.log("Fetching data from URL:", url);
    // console.log("Received data:", data.data);
    // console.log("Received error:", error);
    if (error) throw new Error(error.message || 'حدث خطأ غير متوقع');

    if (!data || !Array.isArray(data)) {
        return [];
    }
    if (data.length > 0) {
        const elements = data.map((element: any) => ({
            ...element,
            created_at: new Date(element.created_at).toLocaleDateString('ar-EG'),
            updated_at: new Date(element.updated_at).toLocaleDateString('ar-EG'),
        }));

        return elements;
    }
    return [];
}