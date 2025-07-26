import React from "react";
import Header from "./header";
import SideMenu from "./side_menu";

interface SideLayoutProps {
  children: React.ReactNode;
}

const SideLayout: React.FC<SideLayoutProps> = ({ children }) => {

  return (
    <div className="flex flex-col h-screen">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        {/* 왼쪽 사이드바 */}
        <SideMenu />

        {/* 메인 콘텐츠 영역 */}
        <div className="flex-1 flex flex-col bg-gray-100 min-h-0">
          <div className="flex-1 overflow-auto p-8">{children}</div>
          
          {/* 간단한 푸터 */}
          <div className="bg-white border-t border-gray-200 px-8 py-3">
            <p className="text-center text-sm text-gray-500">
              © 2024 UNDP Hackerton TEAM. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideLayout;
