import { createBrowserRouter } from "react-router-dom";
import Elements from "../pages/Elements";
import MainPage from "../pages/MainPage";
import Warehouse from "../pages/Warehouses/Warehouse";
import Suppliers from "../pages/Suppliers/Suppliers";
import SupplierDetail from "../pages/Suppliers/SupplierDetail";
import SupplierProvidedService from "../pages/Suppliers/SupplierProvidedService";
import WarehouseDetails from "../pages/Warehouses/WarehouseDetails";
import Orders from "../pages/Orders";
import Units from "../pages/Units";
import WarehouseSupplier from "../components/warehouses/WarehouseSupplier";
import SectionsMapping from "../components/warehouses/SectionsMapping";
import Items from "../pages/Items/Items";
import Category from "../pages/Category/Category";
import Inventory from "../pages/Inventory";
import Customer from "../pages/Customers";
import WarehouseCustomer from "../components/warehouses/WarehouseCustomer";
import ProtectedRoute from "../components/ProtecedRoute";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
    children: [
      { path: "elements", element:<Elements /> },
      { path: "warehouses", element: <Warehouse /> },
      { path: "warehouses/:id", element: <WarehouseDetails />, children: [
        { path: "suppliers", element: <WarehouseSupplier /> },
        { path: "orders", element: <Orders /> },
        { path: "sections", element: <SectionsMapping /> },
        { path: "customers", element: <WarehouseCustomer /> }
      ] },
      {
        path: "suppliers",
        element: <Suppliers />,
      },
      {
        path: "suppliers/:id",
        element: <SupplierDetail />,
        children: [
          { path: "provided-service", element: <SupplierProvidedService /> },
          { path: "orders", element: <Orders /> }
        ],
      },
      {
        path: "units",
        element: <Units />,
      },
      {
        path: "orders",
        element: <Orders />,
      },
      {
        path: "items",
        element: <Items />,
      },
      {
        path: "category",
        element: <Category />,
      },
      {
        path: "inventory",
        element: <Inventory />,
      },
      {
        path:'customers',
        element:<Customer />,
      }
    ],
  },
]);
