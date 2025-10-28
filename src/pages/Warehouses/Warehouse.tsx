// import React from 'react'
import Landing from "../../components/Landing";
import useWarehouseData from "../../hooks/warehouses/warehouse-data";
import { useRef } from "react";
import AddWarehouse from "../../components/Dialogs/Sections/AddWarehouse";
import FullTableContent from "../../components/FullTableContent";

const Warehouse = () => {

  const { error, warehouses, loading, refetch, isFetching } =
    useWarehouseData();

  const AddDialogRef = useRef<HTMLDialogElement>(null);
  
  return (
    <div>
      <Landing
        title="قسم المستودعات"
        subTitle="إدارة المستودعات الخاصة بشركتك"
      />
      <FullTableContent
        name="مستودع"
        pluralName="مستودعات"
        data={warehouses}
        loading={loading}
        error={error}
        isFetching={isFetching}
        refresh={() => refetch()}
        ref={AddDialogRef}
        dialogChild={<AddWarehouse ref={AddDialogRef} />}
      />
    </div>
  );
};

export default Warehouse;
