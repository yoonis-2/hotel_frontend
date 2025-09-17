import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiBox, FiFileText, FiPlusCircle, FiUsers, FiBarChart2, FiSettings, FiLogOut } from "react-icons/fi";

function Dashboard() {
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(() => {
    const saved = localStorage.getItem("sidebarOpen");
    return saved ? JSON.parse(saved) : true;
  });

  const handleLogOut = () => {
    localStorage.removeItem("admin");
  };

  const menuItems = [
    { name: "Dashboard", icon: <FiHome />, path: "/dashboard" },
    { name: "Room", icon: <FiBox />, path: "/product" },
    { name: "News", icon: <FiFileText />, path: "/new" },
    { name: "Add Room", icon: <FiPlusCircle />, path: "/registerproduct" },
    { name: "Add News", icon: <FiFileText />, path: "/news" },
    { name: "Customer", icon: <FiUsers />, path: "/customer" },
    { name: "Reports", icon: <FiBarChart2 />, path: "/rep"},
    { name: "Setting", icon: <FiSettings />, path: "/Setting" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 text-gray-800 transition-all duration-300">
      
      {/* Sidebar */}
      <div className={`bg-purple-500 static z-0 left-0 transition-all duration-300 ${sidebarOpen ? "w-64" : "w-20"} relative`}>
        <div className="flex justify-between items-center p-4">
          {sidebarOpen && <h2 className="text-2xl font-bold  text-white">Dashboard</h2>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-black text-xl bg-white hover:text-black hover:bg-slate-50 focus:outline-none"
          >
            {sidebarOpen ? "✕" : "☰"}
          </button>
        </div>

        <ul className="flex flex-col gap-3 mt-6">
          {menuItems.map((item) => (
            <Link key={item.name} to={item.path}>
              <li
                className={`flex items-center gap-3 p-2 rounded-md hover:bg-purple-600 transition cursor-pointer ${
                  location.pathname === item.path ? "bg-purple-700" : ""
                } text-white`}
              >
                {item.icon}
                {sidebarOpen && <span>{item.name}</span>}
              </li>
            </Link>
          ))}

          <Link to="/login">
            <li onClick={handleLogOut} className="flex items-center gap-3 p-2 rounded-md hover:bg-purple-600 transition cursor-pointer mt-4 text-white">
              <FiLogOut />
              {sidebarOpen && <span>Logout</span>}
            </li>
          </Link>
        </ul>
      </div>

     
    </div>
  );
}

export default Dashboard;
