import { Loader2 } from "lucide-react";

const DetailLoadingState = () => {
  return (
    <div className="w-full h-full flex justify-items-center justify-center items-center">
      <div className="flex flex-col items-center">
        <Loader2 className="animate-spin text-blue-600" />
        <h1 className="text-gray-500">يتم الآن التحميل</h1>
      </div>
    </div>
  );
};

export default DetailLoadingState;
