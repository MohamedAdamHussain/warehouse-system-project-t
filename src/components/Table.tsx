interface TableProps {
  data: Array<Record<string, any>>;
  columns: Array<{ header: string; accessorKey: string }>;
}

const Table = ({ data, columns }: TableProps) => {
  
  return (
    <div>
      <table className="w-full">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.accessorKey} className="py-1.5 bg-gray-200 font-semibold">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id} className="even:bg-gray-100">
              {columns.map((column) => (
                <td className="text-center font-normal py-1.5" key={column.accessorKey}>
                  {row[column.accessorKey]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Table
