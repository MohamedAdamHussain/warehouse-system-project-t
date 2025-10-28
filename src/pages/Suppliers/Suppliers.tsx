import { useRef } from "react";
import FullTableContent from "../../components/FullTableContent";
import Landing from "../../components/Landing";
import useSuppliersData from "../../hooks/suppliers-data";
import AddSupplier from "../../components/Dialogs/Sections/AddSupplier";

const Suppliers = () => {
  const { loading, data, error, isFetching, refetch } = useSuppliersData();

  const AddSupplierRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      {}
      <Landing
        title="قسم الموردين"
        subTitle=" إدارة الموردين أو المصنعين داخل المستودع"
      />
      <FullTableContent
        pluralName="موردين"
        name="مورد"
        loading={loading}
        data={data}
        error={error}
        refresh={() => refetch()}
        isFetching={isFetching}
        ref={AddSupplierRef}
        dialogChild={<AddSupplier />}
      />
    </>
  );
};

export default Suppliers;
