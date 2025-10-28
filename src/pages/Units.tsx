import { useRef } from "react";
import FullTableContent from "../components/FullTableContent";
import Landing from "../components/Landing";
import useUnitData from "../hooks/units-data";
import AddUnit from "../components/Dialogs/Sections/AddUnit";

const Units = () => {
  const { error, data, isLoading, refetch, isFetching } = useUnitData();
  const AddUnitRef = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Landing title="قسم الوحدات" subTitle="إدارة الوحدات الخاصة بشركتك" />
      <FullTableContent
        data={data}
        isFetching={isFetching}
        loading={isLoading}
        error={error}
        name="وحدة"
        pluralName="وحدات"
        refresh={refetch}
        ref={AddUnitRef}
        dialogChild={<AddUnit ref={AddUnitRef} />
        }
      />
    </>
  );
};

export default Units;
