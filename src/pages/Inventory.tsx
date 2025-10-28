import { useRef } from "react";
import FullTableContent from "../components/FullTableContent";
import Landing from "../components/Landing";
import MakeOrder from "../components/Dialogs/Sections/MakeOrder";
import useInventoryData from "../hooks/Inventory/inventory-data";
const Inventory = () => {
  const { data, loading, error, isFetching, refetch } = useInventoryData();
  const makeOrderRef = useRef<HTMLDialogElement>(null);
  return (
    <div>
      <Landing title="قسم المخزون" subTitle="إدارة المخزون الخاص بشركتك" />
      <FullTableContent
        name="مخزون"
        pluralName="مخزونات"
        refresh={() => refetch()}
        ref={makeOrderRef}
        dialogChild={<MakeOrder ref={makeOrderRef} />}
        data={data}
        isFetching={isFetching}
        loading={loading}
        error={error}
      />
    </div>
  );
};

export default Inventory;
