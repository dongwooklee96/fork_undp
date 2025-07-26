import React, { useState, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";

interface MenuItem {
  id: string;
  title: string;
  icon?: string;
  path: string;
}

const SideMenu: React.FC = () => {
  const { url } = usePage();
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('sideMenu-collapsed');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('sideMenu-collapsed', JSON.stringify(isCollapsed));
  }, [isCollapsed]);

  const menuItems: MenuItem[] = [
    {
      id: "dashboard",
      title: "대시보드",
      icon: "📊",
      path: "/dashboard",
    },
    {
      id: "projects",
      title: "프로젝트",
      icon: "📁",
      path: "/projects",
    },
    {
      id: "analytics",
      title: "분석",
      icon: "📈",
      path: "/analytics",
    },
    {
      id: "settings",
      title: "설정",
      icon: "⚙️",
      path: "/settings",
    },
  ];

  const isActive = (path: string) => {
    return url === path || url.startsWith(path + "/");
  };

  return (
    <div
      className={`${isCollapsed ? "w-16" : "w-64"} bg-white shadow-lg flex-shrink-0 overflow-hidden transition-all duration-200 ease-in-out flex flex-col`}
    >
      <nav className="mt-6 flex-1">
        {menuItems.map((item) => (
          <Link
            key={item.id}
            href={item.path}
            className={`w-full flex items-center py-3 text-left hover:bg-gray-100 transition-all duration-200 ease-in-out ${
              isCollapsed ? "justify-center px-0" : "px-6"
            } ${
              isActive(item.path) ? "bg-blue-50 border-r-4 border-blue-500" : ""
            }`}
            title={isCollapsed ? item.title : undefined}
          >
            <span
              className={`text-xl flex-shrink-0 ${isCollapsed ? "mx-auto" : ""}`}
            >
              {item.icon}
            </span>
            {!isCollapsed && (
              <span
                className={`ml-3 transition-all duration-200 ease-in-out ${
                  isActive(item.path)
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700"
                }`}
              >
                {item.title}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* 접기/펼치기 버튼 */}
      <div className="border-t border-gray-200 p-4">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`w-full flex items-center py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-all duration-200 ease-in-out ${
            isCollapsed ? "justify-center px-0" : "justify-center px-3"
          }`}
          title={isCollapsed ? "사이드바 펼치기" : "사이드바 접기"}
        >
          <span
            className={`text-lg transform transition-transform duration-200 ease-in-out ${isCollapsed ? "rotate-180" : ""}`}
          >
            »
          </span>
        </button>
      </div>
    </div>
  );
};

export default SideMenu;
