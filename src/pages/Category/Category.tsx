import Landing from "../../components/Landing";
import FullTableContent from "../../components/FullTableContent";
import useCategoryData from "../../hooks/category/category-data";
import { useRef } from "react";
import AddCategory from "../../components/Dialogs/Sections/AddCategory";

const Category = () => {
  const { data, isLoading, error, isFetching, refetch } = useCategoryData();
  const CategoryRef = useRef<HTMLDialogElement>(null);
  return (
    <div>
      <Landing
        title="قسم الفئات"
        subTitle="إدارة الفئات التي يتم التعامل معها في المستودع"
      />
      <FullTableContent
        data={data}
        loading={isLoading}
        error={error}
        isFetching={isFetching}
        refresh={() => refetch()}
        name="فئة"
        pluralName="فئات"
        ref={CategoryRef}
        dialogChild={<AddCategory ref={CategoryRef} />}
      />
    </div>
  );
};

export default Category;
