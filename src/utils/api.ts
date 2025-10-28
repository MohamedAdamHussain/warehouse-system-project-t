import axios, { AxiosError, AxiosRequestConfig } from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000/api", // Replace with your API base URL
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use((config => {

    config.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
    return config;
}), error => {
    return Promise.reject(error);
});

api.interceptors.response.use((response) => {
    return response;
}, (error) => {
    if (error.response && error.response.status === 401) {
        // Handle unauthorized access, e.g., redirect to login
        window.location.href = '/login';
    }
    return Promise.reject(error);
});

// Types
export type ApiError =
  | { type: 'response'; status: number; message: string; data?: unknown }
  | { type: 'network'; message: string }
  | { type: 'exception'; message: string };

export interface ApiResult<T> {
  data: T | null;
  error: ApiError | null;
}

// دالة مساعدة لمعالجة الأخطاء
function handleApiError(error: unknown): ApiError {
  console.log(error);
  
  const axiosError = error as AxiosError<unknown>;
  if (axiosError && axiosError.response) {
    // if(axiosError.response.status === 4)
    // السيرفر رد بكود خطأ
    const responseData = axiosError.response.data as { message?: string } | null | undefined;
    return {
      type: 'response',
      status: axiosError.response.status,
      message: (responseData && responseData.message) || 'حدث خطأ في الخادم',
      data: axiosError.response.data,
    };
  } else if (axiosError && axiosError.request) {
    // لم يتم تلقي أي رد من السيرفر (انقطاع اتصال)
    return {
      type: 'network',
      message: 'تعذر الاتصال بالخادم. تحقق من اتصالك بالإنترنت.',
    };
  } else {
    // خطأ غير متوقع (exception)
    return {
      type: 'exception',
      message: (error as Error)?.message || 'حدث خطأ غير متوقع',
    };
  }
}

// مثال على دوال جاهزة لاستدعاء API مع معالجة الأخطاء
export async function safeGet<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
  try {
    const response = await api.get<T>(url, config);
    return { data: response.data, error: null };
  } catch (error: unknown) {
    return { data: null, error: handleApiError(error) };
  }
}

export async function safePost<T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
  try {
    const response = await api.post<T>(url, body, config);
    return { data: response.data, error: null };
  } catch (error: unknown) {
    return { data: null, error: handleApiError(error) };
  }
}

export async function safePut<T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
  try {
    const response = await api.put<T>(url, body, config);
    return { data: response.data, error: null };
  } catch (error: unknown) {
    return { data: null, error: handleApiError(error) };
  }
}

export async function safePatch<T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
  try {
    const response = await api.patch<T>(url, body, config);
    return { data: response.data, error: null };
  } catch (error: unknown) {
    return { data: null, error: handleApiError(error) };
  }
}

export async function safeDelete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
  try {
    const response = await api.delete<T>(url, config);
    return { data: response.data, error: null };
  } catch (error: unknown) {
    return { data: null, error: handleApiError(error) };
  }
}

export default api; 