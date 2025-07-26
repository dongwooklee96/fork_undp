import React from "react";
import SideLayout from "../components/side_layouts";

const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">데이터 분석</h1>
        <div className="flex gap-2">
          <div className="relative">
            <select
              className="px-4 py-2 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white w-full"
              style={{
                appearance: "none",
                WebkitAppearance: "none",
                MozAppearance: "none",
              }}
            >
              <option value="2024">2024년</option>
              <option value="2023">2023년</option>
              <option value="2022">2022년</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none"></div>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            보고서 생성
          </button>
        </div>
      </div>

      {/* 핵심 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            총 투자 금액
          </h3>
          <p className="text-2xl font-bold text-gray-800">$3.5M</p>
          <p className="text-sm text-green-600 mt-2">↑ 23% 전년 대비</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-600 mb-2">수혜자 수</h3>
          <p className="text-2xl font-bold text-gray-800">125,430</p>
          <p className="text-sm text-green-600 mt-2">↑ 15% 증가</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-600 mb-2">
            프로젝트 성공률
          </h3>
          <p className="text-2xl font-bold text-gray-800">87%</p>
          <p className="text-sm text-blue-600 mt-2">목표 대비 +7%</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-600 mb-2">SDG 달성도</h3>
          <p className="text-2xl font-bold text-gray-800">72%</p>
          <p className="text-sm text-green-600 mt-2">↑ 5% 개선</p>
        </div>
      </div>

      {/* SDG 목표별 진행 현황 */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          SDG 목표별 진행 현황
        </h2>
        <div className="space-y-4">
          {[
            { goal: "SDG 1 - 빈곤퇴치", progress: 85, color: "bg-red-500" },
            { goal: "SDG 2 - 기아종식", progress: 70, color: "bg-orange-500" },
            {
              goal: "SDG 3 - 건강과 웰빙",
              progress: 90,
              color: "bg-green-500",
            },
            { goal: "SDG 4 - 양질의 교육", progress: 75, color: "bg-blue-500" },
            { goal: "SDG 5 - 성평등", progress: 65, color: "bg-purple-500" },
            {
              goal: "SDG 6 - 깨끗한 물과 위생",
              progress: 80,
              color: "bg-cyan-500",
            },
            {
              goal: "SDG 7 - 깨끗한 에너지",
              progress: 60,
              color: "bg-yellow-500",
            },
          ].map((sdg, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {sdg.goal}
                </span>
                <span className="text-sm font-medium text-gray-700">
                  {sdg.progress}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`${sdg.color} h-3 rounded-full transition-all duration-500`}
                  style={{ width: `${sdg.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 지역별 분포 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            지역별 프로젝트 분포
          </h2>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">
              지역별 분포 차트 (Chart.js 연동 예정)
            </p>
          </div>
        </div>

        {/* 월별 추이 */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            월별 성과 추이
          </h2>
          <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
            <p className="text-gray-500">월별 추이 차트 (Chart.js 연동 예정)</p>
          </div>
        </div>
      </div>

      {/* 프로젝트 타입별 통계 */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          프로젝트 타입별 통계
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  프로젝트 타입
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  프로젝트 수
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  총 예산
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  평균 성공률
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">
                  수혜자 수
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-800">교육 지원</td>
                <td className="py-3 px-4 text-sm text-gray-600">45</td>
                <td className="py-3 px-4 text-sm text-gray-600">$1.2M</td>
                <td className="py-3 px-4 text-sm text-gray-600">92%</td>
                <td className="py-3 px-4 text-sm text-gray-600">45,000</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-800">의료 지원</td>
                <td className="py-3 px-4 text-sm text-gray-600">32</td>
                <td className="py-3 px-4 text-sm text-gray-600">$890K</td>
                <td className="py-3 px-4 text-sm text-gray-600">88%</td>
                <td className="py-3 px-4 text-sm text-gray-600">32,000</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-800">인프라 구축</td>
                <td className="py-3 px-4 text-sm text-gray-600">28</td>
                <td className="py-3 px-4 text-sm text-gray-600">$750K</td>
                <td className="py-3 px-4 text-sm text-gray-600">85%</td>
                <td className="py-3 px-4 text-sm text-gray-600">28,430</td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-3 px-4 text-sm text-gray-800">환경 보호</td>
                <td className="py-3 px-4 text-sm text-gray-600">25</td>
                <td className="py-3 px-4 text-sm text-gray-600">$660K</td>
                <td className="py-3 px-4 text-sm text-gray-600">79%</td>
                <td className="py-3 px-4 text-sm text-gray-600">20,000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

AnalyticsPage.layout = (page: React.ReactNode) => (
  <SideLayout>{page}</SideLayout>
);

export default AnalyticsPage;
