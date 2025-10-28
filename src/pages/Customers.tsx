import { useRef } from "react";
import FullTableContent from "../components/FullTableContent";
import Landing from "../components/Landing";
import AddCustomer from "../components/Dialogs/Sections/AddCustomer";
import useCustomerData from "../hooks/customer/customers-data";

const Customer = () => {
  const { data, isLoading, error, isFetching, refetch } = useCustomerData();
  const makeCustomerRef = useRef<HTMLDialogElement>(null);
  return (
    <div>
      <Landing title="قسم الزبائن" subTitle="إدارة الزبائن الخاصة بشركتك" />
      <FullTableContent
        name="زبون"
        pluralName="زبائن"
        refresh={() => refetch()}
        ref={makeCustomerRef}
        dialogChild={<AddCustomer ref={makeCustomerRef} />}
        data={data}
        isFetching={isFetching}
        loading={isLoading}
        error={error}
      />
    </div>
  );
};

export default Customer;

