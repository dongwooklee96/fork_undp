import React from "react";
import SideLayout from "../components/side_layouts";

const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          📊 그린워싱 분석 리포트
        </h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          새 분석 시작
        </button>
      </div>

      {/* 분석 페이지는 현재 비어있습니다 */}
      <div className="bg-white p-12 rounded-lg shadow-md text-center">
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          분석 페이지
        </h2>
        <p className="text-gray-600 mb-6">
          이 페이지는 향후 개별 프로젝트 분석 기능이 추가될 예정입니다.
        </p>
        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            프로젝트 분석 시작
          </button>
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            분석 히스토리 보기
          </button>
        </div>
      </div>
    </div>
  );
};

AnalyticsPage.layout = (page: React.ReactNode) => (
  <SideLayout>{page}</SideLayout>
);

export default AnalyticsPage;