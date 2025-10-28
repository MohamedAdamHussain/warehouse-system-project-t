import  { useRef } from "react";
import MainContent from "../MainContent";
import useWarehouseSupplier from "../../hooks/warehouses/warehouse-supplier";
import MainButton from "../Buttons/MainButton";
import { useParams } from "react-router-dom";
import LinkingSupplier from "../Dialogs/Sections/LinkingSupplier";
import useWarehouseCustomer from "../../hooks/warehouses/warehouse-customer";
import LinkingCustomer from "../Dialogs/Sections/LinkingCustomer";

const WarehouseCustomer = () => {
  const { id } = useParams();
  const { data, error, loading, isFetching } =
    useWarehouseCustomer({ id: id as string });
  console.log("Warehouse Customer opened" + id);
  const linkRef = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="flex p-2">
        <MainButton onClick={() => {linkRef.current?.showModal()}}>ربط زبون جديد</MainButton>
      </div>
      <LinkingCustomer id={id} ref={linkRef} />
      <MainContent
        pluralName="زبائن"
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

export default WarehouseCustomer;
