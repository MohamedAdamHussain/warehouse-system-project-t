import { X } from 'lucide-react';
import React from 'react'

interface DialogTemplateProps {
    children:React.ReactNode
}


const DialogTemplate = React.forwardRef<HTMLDialogElement, DialogTemplateProps>(({children}: DialogTemplateProps, ref) => {


  return (
    <dialog
      ref={ref}
      className={`dialog`}
    >
      <X
        className="text-gray-500 rounded-b-2xl p-1 absolute right-2 top-2 bg cursor-pointer"
        onClick={() => {ref?.current?.close()}}
      />
      
        {children}
      
    </dialog>
     
  )
});

export default DialogTemplate;

