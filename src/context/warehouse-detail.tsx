import React, { createContext, useContext, useState } from "react";

interface WarehouseSectionContextType {
  warehouseStack: {
    warehouseId: number | null;
    sectionId: number | null;
    name: string | null;
  } | null;
  setWarehouseStack: (
    warehouseStack: {
      warehouseId: number | null;
      sectionId: number | null;
      name: string | null;
    } | null
  ) => void;
}
export const WarehouseSectionContext = createContext<
  WarehouseSectionContextType | undefined
>(undefined);

export const WarehouseSectionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [stack, setStack] = useState<
    {
      warehouseId: number | null;
      sectionId: number | null;
      name: string | null;
    }[]
  >([{ warehouseId: null, sectionId: null, name: null }]);

  return (
    <WarehouseSectionContext.Provider
      value={{ warehouseStack: stack, setWarehouseStack: setStack }}
    >
      {children}
    </WarehouseSectionContext.Provider>
  );
};
