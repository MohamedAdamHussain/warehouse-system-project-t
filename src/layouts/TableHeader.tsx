
import React from 'react'
import MainButton from '../components/Buttons/MainButton'
interface TableHeaderProps {
    isFetching:boolean,
    refresh:() => void,
    name:string
}
const TableHeader = React.forwardRef<HTMLDialogElement,TableHeaderProps>(({isFetching,refresh,name}:TableHeaderProps,ref) => {
  return (
   
      <div className="flex items-center pb-3">
          <MainButton onClick={() => ref?.current?.showModal()}>
            إضافة {name} جديد
          </MainButton>
          <MainButton
            className={isFetching ? "bg-gray-500" : ""}
            disabled={isFetching}
            onClick={refresh}
          >
            تحديث البيانات
          </MainButton>
        </div>
   
  )
})

export default TableHeader
