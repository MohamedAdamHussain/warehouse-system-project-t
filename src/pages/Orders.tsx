import { useRef } from "react";
import FullTableContent from "../components/FullTableContent";
import Landing from "../components/Landing";
import MakeOrder from "../components/Dialogs/Sections/MakeOrder";
import useOrdersData from "../hooks/Orders/orders-data";

const Orders = () => {
  const { data, loading, error, isFetching, refetch } = useOrdersData();
  const makeOrderRef = useRef<HTMLDialogElement>(null);
  return (
    <div>
      <Landing title="قسم الطلبات" subTitle="إدارة الطلبات الخاصة بشركتك" />
      <FullTableContent
        name="طلب"
        pluralName="طلبات"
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

export default Orders;
