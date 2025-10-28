import { useRef, useState } from "react";
// import useWarehouseSection from "../hooks/warehouse-section";
import { safeGet } from "../../utils/api";
import { useQuery } from "@tanstack/react-query";
import { AlertCircleIcon, Loader2 } from "lucide-react";
import DialogTemplate from "../Dialogs/DialogTemplate";
import AddSection from "../Dialogs/Sections/AddSection";
import { useParams } from "react-router-dom";

const SectionsMapping = () => {
  const {id:warehouseId} = useParams();
  const [parentId, setParentId] = useState<number | null>(null);
  const [sectionName, setSectionName] = useState<string[] | null>([]);
  const [stack, setStack] = useState<
    {
      warehouseId: number | null;
      sectionId: number | null;
      name: string | null;
    }[]
  >([{ warehouseId: null, sectionId: null, name: null }]);
  // const { pushToStack, popFromStack, getCurrentStack } = useWarehouseSection();

  const { data, isLoading, error } = useQuery({
    queryKey: ["warehouse", warehouseId, parentId, "-sections"],
    queryFn: async () => {
      const { data, error } = await safeGet("/sections/children", {
        params: { warehouse_id: warehouseId, parent_id: parentId },
      });
      if (data) {
        return data;
      } else if (error) {
        throw new Error(error.message);
      }
      return [];
    },
  });
  // const mutation = useMutation({
  //     mutationFn: async (warehouse_id: number,parent_id: number) => {
  //         const { data, error } = await safeGet('/sections/children', { params: { warehouse_id, parent_id } });
  //         if (data) {
  //             console.log(data);
  //             return data;
  //         } else if (error) {
  //             throw new Error(error.message);
  //         }
  //         return null;
  //     }
  // });
  const AddSectionRef = (useRef as any)(null);
  return (
    <div>
      <div className="flex justify-between items-center mb-2.5">
        <h2>الأقسام</h2>
        <button
          className="bg-blue-500 text-white p-2 rounded hover:shadow-md"
          onClick={() => {
            AddSectionRef.current?.showModal();
          }}
        >
          إضافة قسم
        </button>
        <DialogTemplate ref={AddSectionRef}>
          <AddSection queryKey={ ["warehouse", warehouseId, parentId, "-sections"]} ref={AddSectionRef}  parentId={parentId} warehouseId={warehouseId} />
        </DialogTemplate>
      </div>
      {sectionName && sectionName?.length > 0 && (
        <div className="flex w-full rounded-xl mb-2.5 p-3 border border-gray-300">
          {sectionName?.map((name) => (
            <h4 key={name}>{`${name} > `}</h4>
          ))}
        </div>
      )}
      {isLoading && <Loader2 className="animate-spin" />}
      {error && <h1 className="text-red-600">{error.message}</h1>}
      {data && data.length === 0 && (<div className="flex justify-center items-center flex-col w-full h-52 border border-gray-300"><AlertCircleIcon/><h2>لا يوجد أقسام داخلية لهذا القسم</h2></div>)}
      {/* {openChildren && <SectionsMapping sections={sections.children} />} */}
      {data &&
        Array.isArray(data) &&
        data.length > 0 &&
        data.map((section: any) => (
          <div
            className="bloc w-full border border-gray-100 grid grid-cols-[repeat(7,minmax(0,1fr))] flex-row mb-2.5 justify-between rounded shadow-sm p-2  hover:shadow-md"
            key={section.id}
            onClick={() => {
              // setOpenChildren(true);
              // pushToStack(warehouseId, section.id, section.name);
              setStack((prev) => [
                ...prev,
                { warehouseId, sectionId: section.id, name: section.name },
              ]);
              setSectionName((prev) => [...(prev || []), section.name]);
              setParentId(section.id);
              // mutation.mutate(warehouseId,section.id,{
              //     onSuccess: (data) => {
              //         if(data) {
              //             setSections(data);
              //         }
              //     }
              // });
            }}
          >
            <h2 className="grid-cols-2">{section.name}</h2>
            <p className="grid-cols-3">{section.description}</p>
            <p>{section.type}</p>
            {/* <p>{section.warehouse_id}</p> */}
            {/* <p>{section.parent_id}</p> */}
            <p>{section.order}</p>
            <p
              className={`p-1 rounded-full w-fit h-fit ${
                section.is_active ? "bg-green-300" : "bg-red-300"
              }`}
            >
              {section.is_active ? "مفعل" : "موقف"}
            </p>
            <p>{new Date(section.created_at)?.toLocaleDateString("ar-EG")}</p>
            <p>{new Date(section.updated_at)?.toLocaleDateString("ar-EG")}</p>
            {/* <PlusCircle className="text-gray-500 p-0.5 cursor-pointer font-light hover:bg-blue-100 rounded-full" onClick={}/> */}
          </div>
        ))}
      {stack.length > 0 && stack[stack.length - 1].sectionId && (
        <button
          className="bg-blue-500 text-white p-2 rounded hover:shadow-md"
          onClick={() => {
            setStack((prev) => prev.slice(0, -1));
            setSectionName((prev) => prev?.slice(0, -1) || null);
            // popFromStack();
            // const current = getCurrentStack();
            // setParentId(current ? current.sectionId : null);
            const currentStack = stack[stack.length - 2];
            setParentId(currentStack ? currentStack.sectionId : null);
          }}
        >
          رجوع
        </button>
      )}
    </div>
  );
};

export default SectionsMapping;
