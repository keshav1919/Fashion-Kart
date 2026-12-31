import { ChartBarBig, Layers, LayoutGrid, Package, PackagePen, User, UserRoundCheck } from "lucide-react"


const SideBar = () => {
  return (
    <div>
      <div className="max-w-80 w-full bg-gray-100 p-5">
        <div className="flex flex-col gap-5">

          {/* logo */}
          <div className="flex gap-3 items-center text-off-green">
            <span className="font-bold text-2xl">Keshav</span>
            <UserRoundCheck size={24} />
          </div>

          {/* main   */}
          <div >
            <div className="dashboard-sidebar-btns group">
              <LayoutGrid />
              <span className="group-hover:pl-1 duration-200">Dashboard</span>
            </div>
            <div className="dashboard-sidebar-btns group">
              <PackagePen />
              <span className="group-hover:pl-1 duration-200"> Orders</span>
            </div>
          </div>

          {/* catogary  */}
          <div className="">

            <span className="font-semibold text-secondary">Catalogue </span>
            <div className="m-3">
              <div >
                <div className="dashboard-sidebar-btns group">
                  <Package />
                  <span className="group-hover:pl-1 duration-200">Products </span>
                </div>
                <div className="dashboard-sidebar-btns group">
                  <ChartBarBig />
                  <span className="group-hover:pl-1 duration-200">Categories</span>
                </div>
                <div className="dashboard-sidebar-btns group">
                  <Layers />
                  <span className="group-hover:pl-1 duration-200">SubCategory</span>
                </div>
                <div className="dashboard-sidebar-btns group">
                  <User />
                  <span className="group-hover:pl-1 duration-200">Users</span>
                </div>
              </div>
            </div>
          </div>



        </div>
      </div>

    </div>
  )
}

export default SideBar
