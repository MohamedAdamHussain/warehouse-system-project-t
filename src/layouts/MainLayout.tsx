import SideBar from "../components/SideBar"


const MainLayout = ({children}:React.PropsWithChildren) => {
  return (
    <div className="flex h-screen">
      <div className="flex-1 p-4 overflow-auto">
        {children}
      </div>
      <SideBar/>
    </div>
  )
}

export default MainLayout
