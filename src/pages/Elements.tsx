import { getCoreRowModel, useReactTable } from "@tanstack/react-table";
import Landing from "../components/Landing"

const Elements = () => {
  const data = [
    { id: 1, name: "عنصر 1", description: "وصف العنصر 1" },
    { id: 2, name: "عنصر 2", description: "وصف العنصر 2" },
    { id: 3, name: "عنصر 3", description: "وصف العنصر 3" },
  ];

  const columns = [
    { accessorKey: "description", header: "الوصف" },
    { accessorKey: "name", header: "الاسم" },
    {accessorKey: "id", header: "المعرف"},
  ];
  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });
  return (
    <div>
      <Landing title="قسم العناصر" subTitle="إدارة العناصر التي يتم التعامل معها في المستودع" />
      <div className="my-3.5 rounded-4xl">
      <table className="w-full"> 
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(column => (
                <th className="py-1.5 bg-gray-200 font-semibold" key={column.id}>{column.column.columnDef.header}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} className="even:bg-gray-100">
              {row.getVisibleCells().map(cell => (
                <td className="text-center font-normal py-1.5" key={cell.id}>{cell.getValue() as string}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  )
}



export default Elements
