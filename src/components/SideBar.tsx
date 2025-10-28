// import { NavLink } from "react-router-dom";

// const SideBar = () => {
//   return (
//     <div className="w-64 h-full bg-[#3280c9] text-white p-4 relative">
//       <div>
//         <h2 className="text-lg font-semibold mb-4">المستودعات</h2>
//       <button
//         className="lg:hidden h-8 w-8 text-xl flex items-center justify-center absolute top-3 left-3 z-50 p-2 bg-blue-400 rounded-md"

//       >
//         ☰
//       </button>
//       </div>
//       <ul className="mt-8 block">
//         <li>
//           <NavLink
//             to={"/"}
//             className={({ isActive }) => (isActive ? "bg-blue-400 block p-1 mb-0.5 rounded" : "")}
//           >
//             الرئيسية
//           </NavLink>
//         </li>
//         <li>
//           <NavLink
//             to="/elements"
//             className={({ isActive }) => (isActive ? "bg-blue-400 block p-1 mb-0.5 rounded" : "")}
//           >
//             العناصر
//           </NavLink>
//         </li>
//       </ul>
//     </div>
//   );
// };
// export default SideBar;

import { useState } from "react";
import { NavLink } from "react-router-dom";

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      {/* زر القائمة للجوال */}
      <button
        className={`fixed top-4 left-4 z-50 h-10 w-10 flex items-center justify-center bg-blue-500 text-white rounded-md shadow-lg ${
          isOpen ? "hidden" : "block"
        } `}
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Overlay للجوال */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* الـ Sidebar الرئيسي */}
      <div
        className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 h-full bg-[#3280c9] text-white p-4
        transform transition-transform duration-300 overflow-auto
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        {/* الهيدر */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-blue-300">
          <h2 className="text-xl font-bold text-white text-center">
            المستودعات
          </h2>

          {/* زر الإغلاق للجوال */}
          <button
            className="lg:hidden h-8 w-8 flex items-center justify-center text-white hover:bg-blue-500 rounded"
            onClick={() => setIsOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* قائمة التنقل */}
        <ul className="space-y-2">
          <NavLink
            to={"/"}
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            الرئيسية
          </NavLink>

          <NavLink
            to="/category"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            فئات العناصر
          </NavLink>
          <NavLink
            to="/items"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            العناصر
          </NavLink>

          {/* يمكن إضافة المزيد من العناصر هنا */}

          {/* <NavLink
            to="/"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            الجرد
          </NavLink> */}

          {/* <NavLink
            to="/reports"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            التقارير
          </NavLink> */}

          <NavLink
            to="/warehouses"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            المستودعات
          </NavLink>
          <NavLink
            to="/suppliers"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            الموردين
          </NavLink>
          <NavLink
            to="/customers"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            الزبائن
          </NavLink>
          <NavLink
            to="/units"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            الوحدات
          </NavLink>
          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            الطلبات
          </NavLink>
          <NavLink
            to="inventory"
            className={({ isActive }) =>
              `block p-3 rounded-lg transition-all duration-200 font-medium text-center
                 ${
                   isActive
                     ? "bg-white text-[#3280c9] shadow-md"
                     : "text-white hover:bg-blue-500 hover:shadow-sm"
                 }`
            }
            // onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
          >
            المخزون
          </NavLink>
        </ul>
      </div>
    </>
  );
};

export default SideBar;
