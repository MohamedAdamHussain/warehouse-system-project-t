import Landing from '../../components/Landing'
import FullTableContent from '../../components/FullTableContent'
import useItemsData from '../../hooks/Items/items-data';
import { useRef } from 'react';
import AddItems from '../../components/Dialogs/Sections/AddItems';

const Items = () => {
    const { data, loading, error, isFetching, refetch } = useItemsData();
    // console.log("data : ",data);
    // console.log("loading : ",isLoading);
    // console.log("error : ",error);
    // console.log("isfetching : ",isFetching);
    // // console.log("data : ",data);
    const ItemRef = useRef<HTMLDialogElement>(null);
  return (

    <div>
      <Landing title="قسم العناصر" subTitle="إدارة العناصر التي يتم التعامل معها في المستودع" />
      <FullTableContent data={data} loading={loading} error={error} isFetching={isFetching}  refresh={() => refetch()} name='عنصر' pluralName='عناصر' ref={ItemRef} dialogChild={<AddItems ref={ItemRef} />} />
    </div>
  )
}

export default Items
