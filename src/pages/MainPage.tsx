import { Outlet } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

const MainPage = () => {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
};

export default MainPage;
