import React from 'react'
import DialogTemplate from './Dialogs/DialogTemplate'
import TableHeader from '../layouts/TableHeader'
import MainContent from './MainContent'
interface FullTableContentProps {
   isFetching:boolean,
    refresh:()=>void,
    loading:boolean,
    error:any,
    data:any[],
    dialogChild:React.ReactNode,
    name:string
    pluralName:string
}
const FullTableContent = React.forwardRef<HTMLDialogElement,FullTableContentProps>(({isFetching,refresh,loading,error,data,dialogChild,name,pluralName}:FullTableContentProps,ref) => {
  return (
    <div className="p-3 rounded shadow-sm hover:shadow-md">
        <DialogTemplate ref={ref}>
          {dialogChild}
        </DialogTemplate>
        <TableHeader
          isFetching={isFetching}
          refresh={refresh}
          ref={ref}
          name={name}
        />
        <MainContent
        pluralName={pluralName}
          fetching={isFetching}
          loading={loading}
          error={error}
          data={data}
        />
      </div>
  )
})

export default FullTableContent
