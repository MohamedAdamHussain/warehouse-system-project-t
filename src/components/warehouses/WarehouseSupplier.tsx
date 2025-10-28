import  { useRef } from "react";
import MainContent from "../MainContent";
import useWarehouseSupplier from "../../hooks/warehouses/warehouse-supplier";
import MainButton from "../Buttons/MainButton";
import { useParams } from "react-router-dom";
import LinkingSupplier from "../Dialogs/Sections/LinkingSupplier";

const WarehouseSupplier = () => {
  const { id } = useParams();
  const { data, error, loading, isFetching } =
    useWarehouseSupplier({ id: id as string });
  console.log("Warehouse Supplier opened" + id);
  const linkRef = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="flex p-2">
        <MainButton onClick={() => {linkRef.current?.showModal()}}>ربط مورد جديد</MainButton>
      </div>
      <LinkingSupplier id={id} ref={linkRef} />
      <MainContent
        pluralName="موردين"
        fetching={isFetching}
        loading={loading}
        error={error}
        data={data}
        // refresh={()=>{
        //   refetch();
        // }}
      />
    </>
  );
};

export default WarehouseSupplier;
